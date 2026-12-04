import type { TermsDocument } from "./types";

/**
 * Reviewed by legal. Every string below is verbatim from the approved text,
 * including its spelling and punctuation: do not edit the wording here
 * without a new legal review.
 */
export const HACKATHON_TERMS: TermsDocument = {
    slug: "terms-hackathon",
    title: "CARDANO DEVX HACKATHON OFFICIAL RULES",
    shortTitle: "Hackathon rules",
    summary:
        "The official rules of the Cardano DevX Hackathon, sponsored by IOG and operated by alwaystrue.",
    published: true,
    preamble: [
        "NO PURCHASE NECESSARY. A PURCHASE WILL NOT IMPROVE YOUR CHANCE OF WINNING.",
        "PLEASE READ THESE OFFICIAL RULES CAREFULLY BEFORE ENTERING. By entering or otherwise participating in the Hackathon, you agree to these Cardano DevX Hackathon Official Rules (“Official Rules”), which form a binding contract between you and Sponsor. These rules include grants of rights and indemnities to Sponsor, a class action waiver and a limitation of your remedies. Void where prohibited or restricted by law.",
    ],
    sections: [
        {
            id: "sponsor-and-operator",
            heading: "SPONSOR AND OPERATOR.",
            blocks: [
                "The Cardano DevX Hackathon (the “Hackathon”) is sponsored by IOG Singapore Pte. Ltd. (“IOG” or “Sponsor”). The Hackathon operator is Always True Unipessoal Lda. (“AT”).",
            ],
        },
        {
            id: "hackathon-description",
            heading: "HACKATHON DESCRIPTION.",
            blocks: [
                "The Hackathon is a skills-based competition. It runs from December 10th 12 pm, UTC-0 to December 13th 6 pm, UTC-0 (the “Hackathon Period”). Entry does not constitute entry into any other promotion, contest or sweepstakes. By participating, each entrant unconditionally accepts and agrees to comply with these Official Rules and the decisions of Sponsor, which are final and binding in all respects.",
            ],
        },
        {
            id: "eligibility",
            heading: "ELIGIBILITY.",
            blocks: [
                "The Hackathon is open to individuals who are 18 years of age or older as of the date of entry. The following are NOT eligible to participate or receive a prize: (a) individuals or entities located in, or holding a digital wallet that has transacted in, any jurisdiction subject to sanctions administered or enforced by the U.S. Department of Treasury’s Office of Foreign Assets Control, the United Nations Security Council, the European Union, His Majesty’s Treasury’s Office of Financial Sanctions Implementation or any other applicable sanctions authority; (b) residents or citizens of Singapore; (c) officers, directors and employees of IOG, its parent, subsidiaries, affiliates, advertising and promotion agencies, and AT in its capacity as program operator (the “Promotion Entities”) and each of their immediate family members and/or people living in the same household (“Affiliated Persons”); and (d) individuals participating in the Hackathon in a privileged role (e.g., as a judge, volunteer or administrator).",
            ],
        },
        {
            id: "how-to-enter",
            heading: "HOW TO ENTER.",
            blocks: [
                "During the Hackathon Period, eligible participants must register at https://alwaystrue.io/hackathon and submit a project using the designated Cardano developer tooling specified by AT. Full submission instructions, required tooling, format and deadlines are available at the registration page. Each submission must:",
                {
                    list: [
                        "Be submitted as a public GitHub repository to contact@alwaystrue.io before the deadline. All changes after Submission Deadline will not be taken into consideration.",
                        "The repository should contain the team members and an overview of the project in the README.",
                        "Use https://github.com/input-output-hk/cardano-init and https://github.com/input-output-hk/contracts-library to create the project.",
                        "At least one team member must have at least one recorded interview with AT during and/or after the hackathon.",
                        "All members need to fill up the form shared by AT.",
                    ],
                },
                "The “Submission Deadline” is December 13th 6 pm, UTC-0. Entries received after the Submission Deadline will not be considered. Submissions will be pre-screened on December 14th to select the shortlisted entrants. Shortlisted entrants will be required to present their project during a recorded video call on December 15th (the “Submission Presentation”). Further details will be provided to shortlisted entrants in advance. Limit one entry per individual or team. Team entries are permitted; all team members must individually register. The team is solely responsible for allocating any prize among its members.",
            ],
        },
        {
            id: "entry-conditions",
            heading: "ENTRY CONDITIONS.",
            blocks: [
                "By submitting an entry, you represent, warrant and covenant that:",
                {
                    list: [
                        "your entry is your original work (or, to the extent it incorporates pre-existing or open-source work, you clearly identify those components and only new functionality developed for this Hackathon will be judged);",
                        "your entry and your participation do not violate any law, regulation or third-party rights;",
                        "you will not attempt any attacks against Sponsor’s or any other participant’s systems, infrastructure or data;",
                        "your entry does not contain viruses, malware or any malicious code;",
                        "your entry does not contain material that is sexually explicit, violent, discriminatory, defamatory or otherwise offensive;",
                        "your entry does not infringe the intellectual property, privacy or publicity rights of any third party; and",
                        "you meet all eligibility requirements in these Official Rules.",
                    ],
                },
                "Sponsor reserves the right to disqualify any entry or entrant that, in Sponsor’s sole discretion, fails to comply with these Official Rules or exposes Sponsor to legal, technical or reputational risk.",
            ],
        },
        {
            id: "judging",
            heading: "JUDGING.",
            blocks: [
                "Eligible entries will be evaluated by a panel of 1-3 judges selected by Sponsor, based on the following criteria:",
                {
                    list: [
                        "Technical execution: Architecture, code quality, engineering.",
                        "Innovation and real world applicability.",
                        "Completion: Is the project complete?",
                        "Security: Is the protocol secure?",
                        "Tools: Does the protocol use the designated tools correctly?",
                    ],
                },
                "Judging decisions are final and binding. If Sponsor does not receive a sufficient number of qualifying entries, it may decline to award all prizes.",
            ],
        },
        {
            id: "prizes",
            heading: "PRIZES.",
            blocks: [
                "The following prizes will be awarded (amounts denominated in USD; payment in currency at Sponsor’s election. Likely ADA or a Cardano stablecoin):",
                {
                    list: [
                        "First place: USD 10,000",
                        "Second place: USD 6,000",
                        "Third place: USD 4,000",
                    ],
                },
                "Total prize pool: USD 20,000. The amount of digital currency awarded will be calculated based on its value at the time of issuance. Sponsor’s determination of fair market value is final and binding. Prizes are non-assignable and non-transferable. No cash alternative. Sponsor may substitute a prize of equal or greater value.",
            ],
        },
        {
            id: "winner-verification-and-notification",
            heading: "WINNER VERIFICATION AND NOTIFICATION.",
            blocks: [
                "Winners will be notified via the contact details provided at registration on or before December 18th 6 pm, UTC-0 . To claim a prize, each winner must, by December 23th 12 pm, UTC-0:",
                {
                    list: [
                        "provide their legal name, physical address and any other identity verification information or documentation requested by Sponsor;",
                        "provide any tax-related information requested by Sponsor (which may include a completed W-9 for U.S.-based recipients or W-8BEN for non-U.S.-based recipients);",
                        "hold a Cardano-compatible digital wallet and confirm receipt of a test payment to verify wallet authenticity; and",
                        "execute any eligibility affidavit, liability release and (where permitted by law) publicity release requested by Sponsor.",
                    ],
                },
                "Winners who fail to respond by the claim deadline, or who cannot be verified as eligible, forfeit their prize. A participant is not a winner until Sponsor has completed verification and issued written confirmation.",
            ],
        },
        {
            id: "taxes-and-fees",
            heading: "TAXES AND FEES.",
            blocks: [
                "Winners are solely responsible for all federal, state, local and foreign taxes, duties and reporting obligations arising from receipt of a prize, and for any transaction fees, currency exchange fees or other costs associated with accepting or transferring a prize.",
            ],
        },
        {
            id: "intellectual-property",
            heading: "INTELLECTUAL PROPERTY.",
            blocks: [
                "You retain ownership of your entry. By submitting, you grant the Promotion Entities a worldwide, royalty-free, non-exclusive, irrevocable license to use, reproduce, display, distribute and adapt your entry for promotional and marketing purposes in any media, without further notice, approval or compensation.",
            ],
        },
        {
            id: "publicity",
            heading: "PUBLICITY.",
            blocks: [
                "Except where prohibited by law, your participation in the Hackathon and, if applicable, your acceptance of a prize constitutes your agreement, permission and consent for the Promotion Entities and their designees to use your name, likeness, biographical information, entry details and statements about the Hackathon worldwide and in perpetuity for promotional purposes in any media, without further notice, approval or compensation.",
            ],
        },
        {
            id: "privacy",
            heading: "PRIVACY.",
            blocks: [
                "Your participation is governed by IOG’s Privacy Policy (available at https://www.iog.io/privacy-policy). Information you provide will be used to administer the Hackathon Program and may be shared with the Promotion Entities and their service providers in accordance with that policy.",
            ],
        },
        {
            id: "digital-currency-acknowledgement",
            heading: "DIGITAL CURRENCY ACKNOWLEDGEMENT.",
            blocks: [
                "By participating, you acknowledge and agree that:",
                {
                    list: [
                        "any prize paid in digital currency is intended to constitute a currency payment, not a security, under applicable law;",
                        "digital currencies carry unique legal, tax and market risks compared to fiat currencies, including price volatility and regulatory uncertainty;",
                        "risks associated with using digital currency – including hardware, software and internet failures, malicious software and unauthorised third-party access to your wallet – are your sole responsibility;",
                        "IOG DOES NOT CONTROL OR ENDORSE TRANSFERS OF DIGITAL CURRENCY. ANY PRIZE YOU RECEIVE OR TRANSFER IN CONNECTION WITH THE HACKATHON IS ENTIRELY AT YOUR RISK; and",
                        "THE PROMOTION ENTITIES ARE NOT RESPONSIBLE FOR LOSSES ARISING FROM: (A) USER ERROR (INCLUDING FORGOTTEN PASSWORDS OR INCORRECTLY CONSTRUED TRANSACTIONS); (B) SERVER FAILURE OR DATA LOSS; (C) CORRUPTED WALLET FILES; OR (D) UNAUTHORISED ACCESS BY THIRD PARTIES, INCLUDING PHISHING, BRUTE-FORCE ATTACKS OR OTHER MEANS OF ATTACK AGAINST YOUR WALLET.",
                    ],
                },
            ],
        },
        {
            id: "limitation-of-liability",
            heading: "LIMITATION OF LIABILITY.",
            blocks: [
                "BY ENTERING THE HACKATHON, YOU RELEASE AND HOLD HARMLESS THE PROMOTION ENTITIES FROM ANY CLAIM, LIABILITY, LOSS, DAMAGE (INCLUDING PUNITIVE, INCIDENTAL AND CONSEQUENTIAL DAMAGES) OR EXPENSE (INCLUDING ATTORNEYS’ FEES) ARISING OUT OF OR CONNECTED WITH YOUR PARTICIPATION IN THE HACKATHON OR YOUR RECEIPT, USE OR MISUSE OF ANY PRIZE. Sponsor is not responsible for: lost, late or misdirected entries; technical failures; human error; or errors in Hackathon administration. Sponsor reserves the right to cancel, modify or suspend the Hackathon if fraud, technical problems or causes beyond Sponsor’s reasonable control impair the integrity or feasibility of the Hackathon. Force majeure events include, without limitation, acts of God, war, terrorism, pandemic, government action and equipment failure. If the Hackathon is terminated early, Sponsor will (where possible) select winners from eligible entries received as of the termination date.",
            ],
        },
        {
            id: "general",
            heading: "GENERAL",
            blocks: [
                "These Official Rules are governed by the laws of the State of New York, without regard to conflict of laws principles. Any dispute not subject to arbitration will be brought exclusively in the federal or state courts located in New York County, New York.",
                "Any dispute arising out of or relating to the Hackathon or these Official Rules will be resolved by binding individual arbitration administered by JAMS in New York, New York under JAMS rules. Class arbitration and class actions are not permitted. If the class action waiver is unenforceable, the entire arbitration provision is void. The arbitrator will apply New York law and may not award punitive damages.",
                "If any provision of these Official Rules is held invalid or unenforceable, the remaining provisions continue in full force.",
                "These Official Rules may not be modified except by a written document issued by an authorised representative of Sponsor. Sponsor’s decisions on all matters relating to the Hackathon are final and binding.",
                "This Hackathon is not sponsored, endorsed or administered by any social media platform (including X/Twitter, Discord or LinkedIn) through which it may be promoted. Any information you provide is given to Sponsor, not to those platforms.",
            ],
        },
        {
            id: "winners-list",
            heading: "WINNERS LIST.",
            blocks: [
                "For a list of winners, available after December 18th 6 pm, UTC-0, send a request to contact@alwaystrue.io.",
            ],
        },
    ],
};
