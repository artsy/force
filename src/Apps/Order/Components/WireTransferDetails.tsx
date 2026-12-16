import InstitutionIcon from "@artsy/icons/InstitutionIcon"
import { Flex, Text } from "@artsy/palette"

export const WireTransferDetails = ({
  responsive = true,
  textColor = "mono100",
}: {
  responsive?: boolean
  textColor?: string
}) => (
  <Flex flexDirection="column">
    <Flex alignItems="center">
      <InstitutionIcon fill="green100" width="25px" />
      <Text
        size={responsive ? ["2", "3"] : "3"}
        color={textColor}
        style={{ position: "relative", top: "1px" }}
      >
        Wire transfer
      </Text>
    </Flex>
    <Flex flexDirection="column" mt={0.5} ml={4}>
      <Text color="mono60" fontSize={13}>
        • To pay by wire transfer, complete checkout and a member of the Artsy
        team will contact you with next steps by email.
      </Text>

      <Text color="mono60" fontSize={13}>
        • Please inform your bank that you will be responsible for all wire
        transfer fees.
      </Text>
    </Flex>
  </Flex>
)
