import { get } from "Utils/get"
import { DateTime } from "luxon"
import { graphql } from "react-relay"
import type { RedirectPredicate, RedirectRecord } from "./getRedirect"

import type { SystemContextProps } from "System/Contexts/SystemContext"
import type { redirects_order$data } from "__generated__/redirects_order.graphql"

interface OrderQuery {
  order: redirects_order$data
  featureFlags: SystemContextProps["featureFlags"]
}

type OrderPredicate = RedirectPredicate<OrderQuery>

const goToDetailsIf =
  (pred: (order: redirects_order$data) => boolean, reason): OrderPredicate =>
  ({ order }) => {
    if (pred(order)) {
      return {
        path: `/orders/${order.internalID}/details`,
        reason,
      }
    }
  }

const goToArtworkIfOrderWasAbandoned: OrderPredicate = ({ order }) => {
  if (order.state === "ABANDONED") {
    const artworkID = get(
      order,
      o => o.lineItems?.edges?.[0]?.node?.artwork?.slug,
    )
    // If an artwork ID can't be found, redirect back to home page.
    return {
      path: artworkID ? `/artwork/${artworkID}` : "/",
      reason: "Order was abandoned",
    }
  }
}

const goToDetailsIfOrderIsNotPending = goToDetailsIf(
  order => order.state !== "PENDING",
  "Order is no longer pending",
)

const goToOrder2Checkout: OrderPredicate = ({ order }) => ({
  path: `/orders2/${order.internalID}/checkout`,
  reason: "Checkout has moved to Order2",
})

const goToOrder2CheckoutIfOrderIsPending: OrderPredicate = args => {
  if (args.order.state === "PENDING") return goToOrder2Checkout(args)
}

const goToDetailsIfNotOfferOrder = goToDetailsIf(
  order => order.mode !== "OFFER",
  "Not an offer order",
)

const goToDetailsIfBuyNowCreditCardOrder = goToDetailsIf(
  order => order.paymentMethod === "CREDIT_CARD" && order.mode === "BUY",
  "Order paid by credit card must be offer",
)

const goToDetailsIfNotAwaitingBuyerResponse = goToDetailsIf(
  order => order.awaitingResponseFrom !== "BUYER",
  "Not currently awaiting buyer response",
)

// displayState is used here since an order may be in_review, in which case
// it is still "submitted" to the user and we shouldn't redirect
const goToDetailsIfOrderIsNotSubmitted = goToDetailsIf(
  order => order.displayState !== "SUBMITTED",
  "Order was not yet submitted",
)

const goToDetailsIfNotLastTransactionFailed = goToDetailsIf(
  order => !(order.lastTransactionFailed && order.state === "SUBMITTED"),
  "Order's lastTransactionFailed must be true + state submitted",
)

const goToNewPaymentIfOfferLastTransactionFailed = ({ order }) => {
  if (
    order.mode === "OFFER" &&
    order.lastTransactionFailed &&
    order.state === "SUBMITTED"
  ) {
    return {
      path: `/orders/${order.internalID}/payment/new`,
      reason: "No payment has been successfully made",
    }
  }
}

const goToRespondIfMyLastOfferIsNotMostRecentOffer: OrderPredicate = ({
  order,
}) => {
  if (
    order.myLastOffer &&
    order.lastOffer &&
    DateTime.fromISO(order.myLastOffer.createdAt) >
      DateTime.fromISO(order.lastOffer.createdAt)
  ) {
    return
  }
  return {
    path: `/orders/${order.internalID}/respond`,
    reason: "myLastOffer is not most recent offer",
  }
}

const goToRespondIfAwaitingBuyerResponse: OrderPredicate = ({ order }) => {
  if (order.awaitingResponseFrom === "BUYER") {
    if (order.displayState === "PAYMENT_FAILED") {
      return {
        path: `/orders/${order.internalID}/payment/new`,
        reason: "Payment failed",
      }
    }
    return {
      path: `/orders/${order.internalID}/respond`,
      reason: "Still awaiting buyer response",
    }
  }
}

const goToOrderDetails: OrderPredicate = ({ order }) => {
  return {
    path: `/orders/${order.internalID}/details`,
    reason: "Order details page is ready for this order",
  }
}

const goToOrder2RespondIfEnabled: OrderPredicate = ({
  order,
  featureFlags,
}) => {
  if (counterofferRedesignEnabled({ order, featureFlags })) {
    return {
      path: `/orders2/${order.internalID}/respond`,
      reason: "Order2 counteroffer is enabled for this order",
    }
  }
}

export const COUNTEROFFER_REDESIGN_FLAG =
  "emerald_collector-counteroffer-redesign"

// Temporary type to allow orders queried for the new checkout page to work here
interface Order2RedirectArgs {
  order: { mode?: string | null }
  featureFlags?: SystemContextProps["featureFlags"]
}

export const counterofferRedesignEnabled = ({
  featureFlags,
}: Order2RedirectArgs): boolean => {
  return !!featureFlags?.isEnabled(COUNTEROFFER_REDESIGN_FLAG)
}

export const redirects: RedirectRecord<OrderQuery> = {
  path: "",
  rules: [goToArtworkIfOrderWasAbandoned],
  children: [
    {
      path: "respond",
      rules: [
        goToDetailsIfNotOfferOrder,
        goToDetailsIfNotAwaitingBuyerResponse,
        goToDetailsIfOrderIsNotSubmitted,
        goToNewPaymentIfOfferLastTransactionFailed,
        goToOrder2RespondIfEnabled,
      ],
    },
    {
      path: "offer",
      rules: [goToDetailsIfOrderIsNotPending, goToOrder2Checkout],
    },
    {
      path: "shipping",
      rules: [goToDetailsIfOrderIsNotPending, goToOrder2Checkout],
    },
    {
      path: "payment",
      rules: [goToDetailsIfOrderIsNotPending, goToOrder2Checkout],
    },
    {
      path: "payment/new",
      rules: [
        goToDetailsIfBuyNowCreditCardOrder,
        goToDetailsIfNotLastTransactionFailed,
      ],
    },
    {
      path: "review",
      rules: [goToDetailsIfOrderIsNotPending, goToOrder2Checkout],
    },
    {
      path: "review/counter",
      rules: [
        goToDetailsIfNotOfferOrder,
        goToDetailsIfNotAwaitingBuyerResponse,
        goToDetailsIfOrderIsNotSubmitted,
        goToRespondIfMyLastOfferIsNotMostRecentOffer,
        goToOrder2RespondIfEnabled,
      ],
    },
    {
      path: "review/accept",
      rules: [
        goToDetailsIfNotOfferOrder,
        goToDetailsIfNotAwaitingBuyerResponse,
        goToDetailsIfOrderIsNotSubmitted,
        goToOrder2RespondIfEnabled,
      ],
    },
    {
      path: "review/decline",
      rules: [
        goToDetailsIfNotOfferOrder,
        goToDetailsIfNotAwaitingBuyerResponse,
        goToDetailsIfOrderIsNotSubmitted,
        goToOrder2RespondIfEnabled,
      ],
    },
    {
      path: "status",
      rules: [goToOrderDetails],
    },
    {
      path: "details",
      rules: [
        goToOrder2CheckoutIfOrderIsPending,
        goToRespondIfAwaitingBuyerResponse,
      ],
    },
  ],
}

graphql`
  fragment redirects_order on CommerceOrder {
    internalID
    mode
    state
    displayState
    lastTransactionFailed
    paymentMethod
    ... on CommerceOfferOrder {
      myLastOffer {
        internalID
        createdAt
      }
      lastOffer {
        internalID
        createdAt
      }
      awaitingResponseFrom
    }
    lineItems {
      edges {
        node {
          artwork {
            slug
          }
        }
      }
    }
  }
`
