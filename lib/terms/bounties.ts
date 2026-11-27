import type { TermsDocument } from "./types";

/**
 * Reviewed by legal. Every string below is verbatim from the approved text,
 * including its spelling and punctuation: do not edit the wording here
 * without a new legal review.
 */
export const BOUNTY_TERMS: TermsDocument = {
  slug: "terms-bounties",
  title: "CARDANO DEVX BOUNTY PROGRAM PARTICIPANT RULES",
  shortTitle: "Bounty rules",
  summary:
    "The participant rules of the Cardano DevX Bounty Program, sponsored by IOG and operated by alwaystrue and Delta Lab.",
  published: true,
  preamble: [
    "PLEASE READ THESE RULES CAREFULLY BEFORE PARTICIPATING. By participating in the Bounty Program, you agree to these Participant Rules (“Rules”), which form a binding contract between you and Sponsor. These Rules include grants of rights and indemnities to Sponsor, a class action waiver and a limitation of your remedies. Void where prohibited or restricted by law.",
  ],
  sections: [
    {
      id: "sponsor-and-operator",
      heading: "SPONSOR AND OPERATOR.",
      blocks: [
        "The Cardano DevX Bounty Program (the “Bounty Program”) is sponsored by IOG Singapore Pte. Ltd. (“IOG” or “Sponsor”). The Bounty Program operators are Always True Unipessoal Lda. (“AT”) and Delta Lab Limited (“Delta Lab”).",
      ],
    },
    {
      id: "program-description",
      heading: "PROGRAM DESCRIPTION.",
      blocks: [
        "The Bounty Program is an ongoing developer reward initiative running from November 2026 to February 2027 (the “Program Period”), subject to Sponsor’s right to extend, modify or terminate as described below. Individual bounties are posted on the GitHoney platform (“GitHoney”) and relate to defined development tasks on specified Cardano open-source repositories. Each bounty sets out the deliverable, scope, completion criteria, applicable currency and reward amount. A posted bounty does not create a binding payment obligation until Sponsor issues a written start confirmation. Participation in the Bounty Program does not constitute entry into any other promotion, contest or sweepstakes.",
      ],
    },
    {
      id: "eligibility",
      heading: "ELIGIBILITY.",
      blocks: [
        "The Bounty Program is open to individuals who are 18 years of age or older as of the date of participation. The following are NOT eligible to participate or receive a reward: (a) individuals or entities located in, or holding a digital wallet that has transacted in, any jurisdiction subject to sanctions administered or enforced by the U.S. Department of Treasury’s Office of Foreign Assets Control, the United Nations Security Council, the European Union, His Majesty’s Treasury’s Office of Financial Sanctions Implementation or any other applicable sanctions authority; (b) residents or citizens of Singapore; (c) officers, directors and employees of IOG, its parent, subsidiaries, affiliates, advertising and promotion agencies and AT and Delta Lab in their capacities as Bounty Program operators (the “Promotion Entities”) and each of their immediate family members or people living in the same household; and (d) Delta Lab personnel, in respect of any bounty relating to a tool that Delta Lab maintains. Delta Lab personnel may participate in other bounties but are not eligible to receive a reward on tools they maintain.",
      ],
    },
    {
      id: "how-to-participate",
      heading: "HOW TO PARTICIPATE",
      blocks: [
        "Bounties are posted on GitHub at https://github.com/orgs/alwaystrueio/projects/3. To participate in an individual bounty, you must:",
        {
          list: [
            "review the bounty scope, deliverable and completion criteria set out on the relevant GitHub issue;",
            "register interest and confirm willingness to complete Sponsor’s KYC process via the channel designated in the bounty listing (“Interest Registration”);",
            "receive written confirmation from AT that you have been selected as resolver for that bounty and that Sponsor has cleared your KYC and confirmed start (a “Start Confirmation”). You must not commence paid work before receiving a Start Confirmation;",
            "complete the work and submit your deliverable as specified in the bounty listing and within the timeframe stated;",
            "obtain independent technical review and authorized merge of your deliverable as required by the bounty listing; and",
            "complete Sponsor’s verification process and submit wallet details as required.",
          ],
        },
        "No payment obligation arises until Sponsor issues a Start Confirmation and subsequently verifies and approves the completed deliverable. Posting a bounty or registering interest does not create any right to payment.",
      ],
    },
    {
      id: "entry-conditions",
      heading: "ENTRY CONDITIONS.",
      blocks: [
        "By participating in a bounty, you represent, warrant and covenant that:",
        {
          list: [
            "your work is your own original contribution and does not infringe any third-party intellectual property or other rights;",
            "your participation and the deliverable you submit do not violate any law, regulation or third-party rights;",
            "you will comply with the license terms of the target repository;",
            "you will not submit work that you or any other resolver has previously submitted for the same or a materially similar bounty;",
            "you will not attempt any attacks against Sponsor’s or any other participant’s systems, infrastructure or data;",
            "you will not directly or indirectly disclose the existence or details of an unconfirmed bounty scope to any third party except as expressly permitted; and",
            "you meet all eligibility requirements in these Rules.",
          ],
        },
        "Sponsor and AT reserve the right to disqualify any participant or rescind any Start Confirmation if, in Sponsor’s sole discretion, the participant fails to comply with these Rules or exposes Sponsor to legal, technical or reputational risk.",
      ],
    },
    {
      id: "rewards",
      heading: "REWARDS.",
      blocks: [
        "The reward for each bounty is stated in the relevant GitHoney listing and denominated in USD. Payment is made in ADA or USDCx on-chain, calculated at the value of the applicable currency at the time of payment. The total bounty pool for the Program Period is up to USD 50,000, subject to Sponsor’s financial approval of individual bounties. Rewards are non-assignable and non-transferable. No cash alternative. Sponsor may adjust, withdraw or substitute a bounty at any time before issuing a Start Confirmation. After a Start Confirmation is issued, Sponsor will not reduce the stated reward without the resolver’s written consent, except where the resolver has failed to meet the completion criteria. Each bounty reward is paid once. Sponsor will not fund the same deliverable twice.",
      ],
    },
    {
      id: "verification-and-payment",
      heading: "VERIFICATION AND PAYMENT.",
      blocks: [
        "To receive a reward, you must:",
        {
          list: [
            "complete, to Sponsor’s satisfaction, Sponsor’s compliance process, including providing your legal name, physical address, any identity documentation requested by Sponsor and wallet address, using the private channel designated by Sponsor (do not submit identity documents publicly);",
            "provide any tax-related information requested by Sponsor (which may include a completed W-9 for U.S.-based recipients or W-8BEN for non-U.S.-based recipients);",
            "hold a Cardano-compatible digital wallet and confirm receipt of a test payment to verify wallet authenticity before each payment is issued. Wallet checks must be completed before each individual payment, not just once at program entry; and",
            "provide Sponsor with any other information or documentation requested to confirm eligibility and compliance.",
          ],
        },
        "Payment is released only after Sponsor has verified your identity and wallet, confirmed independent technical acceptance of the deliverable and cleared the transaction through its payment process. A successful merge, platform notification or AT confirmation alone does not trigger payment. Rewards will be paid in ADA or USDCx on-chain via GitHoney’s smart contract escrow. Sponsor controls all signing authority and payment release. If you do not complete verification within 30 days of Sponsor notifying you that your deliverable has been accepted, your reward will be forfeited.",
      ],
    },
    {
      id: "taxes-and-fees",
      heading: "TAXES AND FEES.",
      blocks: [
        "You are solely responsible for all federal, state, local and foreign taxes, duties and reporting obligations arising from receipt of a reward, and for any transaction fees, gas fees, currency exchange fees or other costs associated with receiving or transferring a reward.",
      ],
    },
    {
      id: "githoney-platform-disclaimer",
      heading: "GITHONEY PLATFORM DISCLAIMER.",
      blocks: [
        "GitHoney is a third-party platform not affiliated with or controlled by IOG. IOG is not responsible for the practices, terms, availability or actions of GitHoney. Your use of GitHoney is subject to GitHoney’s own terms of service. If any provision of GitHoney’s terms conflicts with these Rules, these Rules govern your relationship with IOG. Without limiting the foregoing, IOG does not warrant that GitHoney will be available, error-free or fit for any particular purpose. Technical issues with the GitHoney platform (including smart contract failures, bot errors or platform downtime) do not create any payment obligation on IOG’s part beyond what these Rules expressly provide.",
      ],
    },
    {
      id: "conflict-of-interest",
      heading: "CONFLICT OF INTEREST.",
      blocks: [
        "Delta Lab designs bounty briefs for the Bounty Program and also maintains certain Cardano tools (including Mesh, Whisky and Vodka). Bounties relating to tools maintained by Delta Lab are adjudicated solely by IOG, not by Delta Lab. Delta Lab personnel are not eligible to receive rewards on those tools and receive no bounty allocation for direct work on them. This arrangement has been disclosed to participants to ensure transparency. If you have concerns about how a specific bounty was adjudicated, contact Sponsor at contact@alwaystrue.io.",
      ],
    },
    {
      id: "intellectual-property",
      heading: "INTELLECTUAL PROPERTY.",
      blocks: [
        "You retain ownership of your contribution, subject to the license terms of the target repository. By submitting a deliverable, you grant the Promotion Entities a worldwide, royalty-free, non-exclusive, irrevocable license to reference, reproduce and publicize your contribution and your participation in the Bounty Program for promotional and reporting purposes, without further notice, approval or compensation.",
      ],
    },
    {
      id: "publicity",
      heading: "PUBLICITY.",
      blocks: [
        "Except where prohibited by law, your participation in the Bounty Program and, if applicable, your receipt of a reward constitutes your agreement, permission and consent for the Promotion Entities and their designees to use your name, biographical information and details of your contribution worldwide and in perpetuity for promotional and reporting purposes in any media, without further notice, approval or compensation.",
      ],
    },
    {
      id: "privacy",
      heading: "PRIVACY.",
      blocks: [
        "Your participation is governed by IOG’s Privacy Policy (available at https://www.iog.io/privacy-policy). Information you provide will be used to administer the Bounty Program and may be shared with the Promotion Entities and their service providers in accordance with that policy.",
      ],
    },
    {
      id: "digital-currency-acknowledgement",
      heading: "DIGITAL CURRENCY ACKNOWLEDGEMENT.",
      blocks: [
        "By participating, you acknowledge and agree that:",
        {
          list: [
            "any reward paid in digital currency (ADA or USDCx) is intended to constitute a currency payment, not a security, under applicable law;",
            "digital currencies carry unique legal, tax and market risks compared to fiat currencies, including price volatility and regulatory uncertainty;",
            "risks associated with using digital currency — including hardware, software and internet failures, malicious software and unauthorised third-party access to your wallet — are your sole responsibility;",
            "IOG DOES NOT CONTROL OR ENDORSE TRANSFERS OF DIGITAL CURRENCY. ANY REWARD YOU RECEIVE OR TRANSFER IN CONNECTION WITH THE BOUNTY PROGRAM IS ENTIRELY AT YOUR RISK; and",
            "THE PROMOTION ENTITIES ARE NOT RESPONSIBLE FOR LOSSES ARISING FROM: (I) USER ERROR (INCLUDING FORGOTTEN PASSWORDS OR INCORRECTLY CONSTRUED TRANSACTIONS); (II) SERVER FAILURE OR DATA LOSS; (III) CORRUPTED WALLET FILES; OR (IV) UNAUTHORISED ACCESS BY THIRD PARTIES, INCLUDING PHISHING, BRUTE-FORCE ATTACKS OR OTHER MEANS OF ATTACK AGAINST YOUR WALLET.",
          ],
        },
      ],
    },
    {
      id: "limitation-of-liability",
      heading: "LIMITATION OF LIABILITY.",
      blocks: [
        "BY PARTICIPATING IN THE BOUNTY PROGRAM, YOU RELEASE AND HOLD HARMLESS THE PROMOTION ENTITIES FROM ANY CLAIM, LIABILITY, LOSS, DAMAGE (INCLUDING PUNITIVE, INCIDENTAL AND CONSEQUENTIAL DAMAGES) OR EXPENSE (INCLUDING ATTORNEYS’ FEES) ARISING OUT OF OR CONNECTED WITH YOUR PARTICIPATION IN THE BOUNTY PROGRAM OR YOUR RECEIPT, USE OR MISUSE OF ANY REWARD. Sponsor is not responsible for: late, lost or misdirected submissions; technical failures (including GitHoney platform issues); human error; or errors in Bounty Program administration. Sponsor reserves the right to cancel, modify or suspend the Bounty Program or any individual bounty at any time, with or without notice. Force majeure events include, without limitation, acts of God, war, terrorism, pandemic, government action and equipment failure.",
      ],
    },
    {
      id: "general",
      heading: "GENERAL",
      blocks: [
        "These Rules are governed by the laws of the State of New York, without regard to conflict of laws principles. Any dispute not subject to arbitration will be brought exclusively in the federal or state courts located in New York County, New York.",
        "Any dispute arising out of or relating to the Bounty Program or these Rules will be resolved by binding individual arbitration administered by JAMS in New York, New York under JAMS rules. Class arbitration and class actions are not permitted. If the class action waiver is unenforceable, the entire arbitration provision is void. The arbitrator will apply New York law and may not award punitive damages.",
        "If any provision of these Rules is held invalid or unenforceable, the remaining provisions continue in full force.",
        "These Rules may not be modified except by a written document issued by an authorized representative of Sponsor. Sponsor’s decisions on all matters relating to the Bounty Program are final and binding.",
        "The Bounty Program is not sponsored, endorsed or administered by any social media platform through which it may be promoted. Any information you provide is given to Sponsor, not to those platforms.",
      ],
    },
    {
      id: "contact",
      heading: "CONTACT.",
      blocks: [
        "For questions about the Bounty Program or these Rules, contact Sponsor at contact@alwaystrue.io.",
      ],
    },
  ],
};
