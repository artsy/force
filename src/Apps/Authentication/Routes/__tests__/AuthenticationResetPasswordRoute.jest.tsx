import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { AuthenticationResetPasswordRoute } from "Apps/Authentication/Routes/AuthenticationResetPasswordRoute"
import { MockBoot } from "DevTools/MockBoot"
import { mockLocation, resetMockLocation } from "DevTools/mockLocation"
import { useRouter } from "System/Hooks/useRouter"
import { resetPassword } from "Utils/auth"
import { getENV } from "Utils/getENV"

jest.mock("System/Hooks/useRouter")
jest.mock("Utils/auth")
jest.mock("Utils/getENV")

describe("AuthenticationResetPasswordRoute", () => {
  const mockUseRouter = useRouter as jest.Mock
  const mockResetPassword = resetPassword as jest.Mock
  const mockGetENV = getENV as jest.Mock

  let query: Record<string, string> = {}

  const renderRoute = () => {
    render(
      <MockBoot>
        <AuthenticationResetPasswordRoute />
      </MockBoot>,
    )
  }

  const submitForm = async () => {
    fireEvent.change(screen.getByPlaceholderText("New password"), {
      target: { name: "password", value: "Secretsecret1" },
    })

    fireEvent.change(screen.getByPlaceholderText("Confirm new password"), {
      target: { name: "passwordConfirmation", value: "Secretsecret1" },
    })

    fireEvent.submit(screen.getByText("Change My Password"))

    await waitFor(() => {
      expect(screen.getByText("Password Updated")).toBeInTheDocument()
    })
  }

  beforeEach(() => {
    query = {}

    mockUseRouter.mockImplementation(() => ({ match: { location: { query } } }))

    mockResetPassword.mockImplementation(() => {
      return Promise.resolve()
    })

    mockLocation()

    mockGetENV.mockImplementation(() => {
      return "token"
    })
  })

  afterEach(() => {
    mockUseRouter.mockRestore()
    mockResetPassword.mockRestore()
    resetMockLocation()
  })

  it("renders the form", async () => {
    renderRoute()

    expect(screen.getByText("Change Your Password")).toBeInTheDocument()
    expect(screen.getByText("Change My Password")).toBeInTheDocument()
  })

  it("resets the password and redirects", async () => {
    renderRoute()

    fireEvent.change(screen.getByPlaceholderText("New password"), {
      target: { name: "password", value: "Secretsecret1" },
    })

    fireEvent.change(screen.getByPlaceholderText("Confirm new password"), {
      target: { name: "passwordConfirmation", value: "Secretsecret1" },
    })

    fireEvent.submit(screen.getByText("Change My Password"))

    await waitFor(() => {
      expect(screen.getByText("Password Updated")).toBeInTheDocument()

      expect(mockResetPassword).toBeCalledWith({
        password: "Secretsecret1",
        passwordConfirmation: "Secretsecret1",
        resetPasswordToken: "token", // pragma: allowlist secret
      })

      expect(window.location.assign).toBeCalledWith("/login")
    })
  })

  describe("redirects only to allowed destinations after reset", () => {
    it.each([
      ["a non-http scheme", "javascript:alert(1)"],
      ["an unrecognized host", "https://evil.example/"],
    ])("uses /login for %s", async (_label, value) => {
      query = { reset_password_redirect_to: value }
      renderRoute()

      await submitForm()

      expect(window.location.assign).toBeCalledTimes(1)
      expect(window.location.assign).toBeCalledWith("/login")
    })

    it.each(["/artists", "https://www.artsy.net/x"])(
      "still redirects to %s",
      async value => {
        query = { reset_password_redirect_to: value }
        renderRoute()

        await submitForm()

        expect(window.location.assign).toBeCalledWith(value)
      },
    )

    it("falls back to /login when no destination is given", async () => {
      renderRoute()

      await submitForm()

      expect(window.location.assign).toBeCalledWith("/login")
    })
  })
})
