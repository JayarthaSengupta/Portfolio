
import type { Project } from "./types";
import { createTech } from "./helpers";

export const crowdchain: Project = {
  slug: "crowdchain",
  name: "CrowdChain",
  category: "Blockchain · Web3 · Crowdfunding",
  status: "Completed",

  summary:
    "A decentralised crowdfunding application built on Ethereum, featuring community-based creator verification, IPFS document storage, and smart-contract-managed campaign funding.",

  cardSummary:
    "An Ethereum-based crowdfunding dApp with community verification, IPFS document storage, and automated fund distribution.",

  github: "https://github.com/JayarthaSengupta/CrowdChain",

  stack: [
    createTech(
      "Solidity",
      "Smart-contract programming language.",
      "Implements creator verification, campaign management, contributions, withdrawals, and refunds."
    ),
    createTech(
      "Hardhat",
      "Ethereum development environment.",
      "Compiles, deploys, and runs smart contracts on local and Sepolia networks."
    ),
    createTech(
      "Ethers.js v6",
      "Ethereum interaction library.",
      "Connects the frontend to wallets, contract functions, and blockchain transactions."
    ),
    createTech(
      "JavaScript",
      "Frontend application logic.",
      "Coordinates wallet interactions, document uploads, and smart-contract operations."
    ),
    createTech(
      "HTML5",
      "Frontend structure.",
      "Defines the application's pages, forms, and interface elements."
    ),
    createTech(
      "CSS3",
      "Frontend styling.",
      "Controls the application's layout, visual presentation, and responsive styling."
    ),
    createTech(
      "Ethereum",
      "Blockchain platform.",
      "Provides the network on which campaign activity and transactions are recorded."
    ),
    createTech(
      "MetaMask",
      "Cryptocurrency wallet.",
      "Allows users to connect accounts, approve transactions, and interact with the application."
    ),
    createTech(
      "IPFS",
      "Distributed file storage protocol.",
      "Stores creator verification documents using content-addressed identifiers."
    ),
    createTech(
      "Pinata",
      "IPFS pinning service.",
      "Handles uploads and pinning of creator verification documents on IPFS."
    ),
    createTech(
      "Node.js",
      "JavaScript runtime.",
      "Runs the local application server and development scripts."
    ),
  ],

  details: [
    {
      title: "Overview",
      paragraphs: [
        "CrowdChain is a decentralised crowdfunding application built around Ethereum smart contracts. It allows creators to apply for community verification, publish fundraising campaigns, and receive contributions directly through blockchain transactions.",
        "Rather than relying on a conventional centralised platform to manage funds, the application uses smart-contract rules to govern campaign creation, contributions, withdrawals, and refunds. Creator verification documents are stored through IPFS using Pinata."
      ],
    },
    {
      title: "Architecture & Engineering",
      paragraphs: [
        "The application uses a browser-based frontend built with HTML, CSS, and JavaScript. Ethers.js connects the interface to the Ethereum network, while MetaMask handles wallet connectivity and transaction signing.",
        "The Solidity contract manages creator applications, community voting, campaign records, contribution tracking, and fund distribution. Hardhat provides the development environment for compiling and deploying the contract, while a lightweight Node.js server serves the frontend."
      ],
      bullets: [
        "Frontend: HTML, CSS, and JavaScript with Ethers.js.",
        "Wallet integration: MetaMask for account access and transaction signing.",
        "Smart contracts: Solidity contracts deployed and managed through Hardhat.",
        "Document storage: IPFS and Pinata for creator verification documents.",
        "Networks: Local Hardhat network and Sepolia test network."
      ],
    },
    {
      title: "Crowdfunding Workflow",
      paragraphs: [
        "Creators begin by submitting a verification application containing an IPFS document identifier. Other users can vote on the application, and a creator is automatically verified after receiving five upvotes. Each wallet address can vote only once on a given application, and creators cannot vote on their own applications.",
        "Verified creators can then create campaigns with a funding goal and deadline. Contributors send ETH directly to the contract. Once the deadline has passed, the creator can withdraw the funds if the goal was reached. If the campaign fails to meet its goal, contributors can individually claim refunds."
      ],
      bullets: [
        "Creator verification through community upvotes.",
        "Campaign creation restricted to verified creators.",
        "ETH contributions tracked separately for each campaign and contributor.",
        "Withdrawals permitted after the deadline when the funding goal is met.",
        "Contributor-initiated refunds when a campaign fails to reach its goal.",
        "Campaign title and description can be edited before withdrawal."
      ],
    },
    {
      title: "Engineering Focus",
      paragraphs: [
        "The project brings together smart-contract development, wallet integration, decentralised document storage, and browser-based blockchain interactions. A key engineering consideration was keeping the application's funding rules inside the smart contract rather than relying on frontend logic.",
        "The project also includes a gas and performance analysis script. It deploys a fresh contract on a local Hardhat network, executes the main application workflow using test accounts, and reports gas consumption, estimated ETH costs, and execution timings for contract operations."
      ],
    },
    {
      title: "Security Considerations",
      paragraphs: [
        "The withdrawal and refund operations follow the checks-effects-interactions pattern by updating relevant contract state before transferring ETH. The contract also restricts withdrawals to campaign creators and prevents repeated withdrawals or refunds for the same recorded contribution.",
        "The implementation has limitations: wallet-based voting does not establish real-world identity or prevent users from creating multiple wallets; refunds must be claimed by contributors rather than being issued automatically; and the contract does not include an emergency pause mechanism. Pinata credentials must also be kept out of publicly accessible frontend code. The included gas and scenario analysis is development-level testing, not a formal security audit."
      ],
    },
  ],

  media: {
    cardImage: {
      src: "/projects/crowdchain/screenshots/home-page.png",
      alt: "CrowdChain application home page",
      title: "CrowdChain"
    },

    screenshots: [
      {
        src: "/projects/crowdchain/screenshots/home-page.png",
        alt: "CrowdChain home page",
        title: "Home Page",
        caption: "The main application interface and entry point to the crowdfunding workflow."
      },
      {
        src: "/projects/crowdchain/screenshots/home-how-it-works.png",
        alt: "CrowdChain how it works section",
        title: "How It Works",
        caption: "An overview of the application's crowdfunding process."
      },
      {
        src: "/projects/crowdchain/screenshots/get-verified-pending.png",
        alt: "Pending creator verification application",
        title: "Verification Pending",
        caption: "A creator application awaiting community votes."
      },
      {
        src: "/projects/crowdchain/screenshots/get-verified-complete.png",
        alt: "Completed creator verification",
        title: "Creator Verified",
        caption: "The creator verification interface after reaching the required upvote threshold."
      },
      {
        src: "/projects/crowdchain/screenshots/vote-landing-candidate.png",
        alt: "Creator verification voting landing page",
        title: "Voting Landing Page",
        caption: "The interface for accessing creator verification applications."
      },
      {
        src: "/projects/crowdchain/screenshots/vote-page-user.png",
        alt: "Creator application from the applicant's perspective",
        title: "Applicant View",
        caption: "The creator-facing view of a verification application."
      },
      {
        src: "/projects/crowdchain/screenshots/vote-page-voter.png",
        alt: "Creator application from a voter's perspective",
        title: "Voter View",
        caption: "The interface through which users review and vote on creator applications."
      },
      {
        src: "/projects/crowdchain/screenshots/create-campaign.png",
        alt: "CrowdChain campaign creation interface",
        title: "Create Campaign",
        caption: "The form used by verified creators to publish a crowdfunding campaign."
      }
    ],

    diagrams: [
      {
        src: "/projects/crowdchain/diagrams/context-diagram.png",
        alt: "CrowdChain system context diagram",
        title: "System Context",
        caption: "A high-level view of the application and its interactions with users, wallets, blockchain infrastructure, and IPFS storage."
      },
      {
        src: "/projects/crowdchain/diagrams/dashboard.png",
        alt: "CrowdChain performance analysis dashboard",
        title: "Analysis Dashboard",
        caption: "A consolidated view of the project's gas and performance analysis."
      },
      {
        src: "/projects/crowdchain/diagrams/eth-cost.png",
        alt: "Estimated ETH transaction costs",
        title: "Estimated ETH Costs",
        caption: "A comparison of estimated ETH costs across analysed contract operations."
      },
      {
        src: "/projects/crowdchain/diagrams/gas-distribution.png",
        alt: "Gas consumption distribution",
        title: "Gas Distribution",
        caption: "The distribution of gas consumption across analysed operations."
      },
      {
        src: "/projects/crowdchain/diagrams/gas-usage.png",
        alt: "Gas usage across smart-contract operations",
        title: "Gas Usage",
        caption: "Gas consumption measurements for the contract workflow."
      },
      {
        src: "/projects/crowdchain/diagrams/security-scenarios.png",
        alt: "Smart-contract security scenario analysis",
        title: "Security Scenarios",
        caption: "The contract scenarios and failure conditions covered by the analysis."
      },
      {
        src: "/projects/crowdchain/diagrams/view-latency.png",
        alt: "Smart-contract read operation timing",
        title: "Read Latency",
        caption: "Execution timings recorded for read operations in the local development environment."
      },
      {
        src: "/projects/crowdchain/diagrams/voting-progression.png",
        alt: "Creator verification voting progression",
        title: "Voting Progression",
        caption: "The progression of community votes toward the creator verification threshold."
      }
    ],
  },
};
