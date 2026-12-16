import { cva } from 'class-variance-authority';
import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import {
  BookOpenIcon,
  CodeIcon,
  FileTextIcon,
  GlobeIcon,
  LayoutIcon,
  TerminalIcon,
  ZapIcon,
} from 'lucide-react';
import { JetBrains_Mono } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { Marquee } from '@/app/(home)/marquee';
import { PreviewImages, ProcessStrip, Writing } from '@/app/(home)/page.client';
import { cn } from '@/lib/cn';
import ChainlinkDark from '../../content/images/logos/chainlink-dark.png';
import ChainlinkLight from '../../content/images/logos/chainlink-light.png';
import GnosisDark from '../../content/images/logos/gnosis-dark.png';
import GnosisLight from '../../content/images/logos/gnosis-light.png';
import MyriaDark from '../../content/images/logos/myria-dark.png';
import MyriaLight from '../../content/images/logos/myria-light.png';
import OmiseGoDark from '../../content/images/logos/omisego-dark.png';
import OmiseGoLight from '../../content/images/logos/omisego-light.png';
import PaytomatDark from '../../content/images/logos/paytomat-dark.png';
import PaytomatLight from '../../content/images/logos/paytomat-light.png';
import PortraitImage from '../../content/images/portrait.webp';
import KasimaImage from '../../content/images/reference-kasima.jpeg';
import KhangImage from '../../content/images/reference-khang.jpeg';
import PongImage from '../../content/images/reference-pong.jpeg';
import StephenImage from '../../content/images/reference-stephen.jpeg';
import StoryImage from '../../content/images/story.png';

const headFont = JetBrains_Mono({ subsets: ['latin'], variable: '--font-head-web' });

const headingVariants = cva('font-head font-bold tracking-tight text-balance', {
  variants: {
    variant: {
      h2: 'text-2xl lg:text-3xl',
      h3: 'text-lg lg:text-xl',
    },
  },
});

const buttonVariants = cva(
  'inline-flex justify-center rounded-md px-5 py-3 font-head text-sm font-bold transition-[color,background-color,filter]',
  {
    variants: {
      variant: {
        primary: 'bg-mark text-mark-ink hover:brightness-95',
        secondary: 'border bg-fd-secondary text-fd-secondary-foreground hover:bg-fd-accent',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

const cardVariants = cva('rounded-2xl text-sm p-6 bg-origin-border shadow-lg', {
  variants: {
    variant: {
      secondary: 'bg-brand-secondary text-brand-secondary-foreground',
      default: 'border bg-fd-card',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export default function Page() {
  return (
    <main className={cn(headFont.variable, 'pt-4 pb-6 md:pb-12')}>
      {/* at least one screen tall, so the testimonials slider is out of sight on landing */}
      <div className="flex min-h-[calc(100svh-1rem)] flex-col">
        <div className="relative mx-auto flex w-full max-w-[1400px] flex-col overflow-hidden rounded-2xl border bg-fd-card md:min-h-[380px] md:flex-row">
          <div className="relative flex flex-1 flex-col justify-center p-5 md:p-12 md:pr-[280px]">
            <h1 className="mb-4 font-head text-[27px] leading-snug font-bold tracking-tight lg:text-4xl xl:text-5xl xl:leading-snug">
              Hi. I'm Dmytro!
              <br />I write developer docs&nbsp;for
              <br />
              web3 and AI companies.
            </h1>
            <p className="mb-6 font-mono text-sm text-fd-muted-foreground">
              5 clients · Fintech, L2s, Stablecoins
            </p>
            <div className="flex w-fit flex-row flex-wrap items-center gap-3">
              <a href="#contact" className={buttonVariants()}>
                Get in Touch
              </a>
              <Link href="/portfolio" className={buttonVariants({ variant: 'secondary' })}>
                View Portfolio
              </Link>
            </div>
          </div>
          <Image
            src={PortraitImage}
            alt="Cartoon portrait of Dmytro"
            priority
            className="pointer-events-none absolute right-8 bottom-0 hidden h-[340px] w-auto md:block"
          />
        </div>

        <div className="grid flex-1 grid-cols-1 content-center gap-10 py-7 px-6 mx-auto w-full max-w-[1400px] md:px-12 lg:grid-cols-2 lg:py-10">
          <p className="text-2xl tracking-tight leading-snug font-light col-span-full md:text-2xl xl:text-3xl">
            Documentation engineer with 8+ years of experience across{' '}
            <span className="font-semibold">blockchain ecosystems</span>,{' '}
            <span className="font-semibold">payments</span>,{' '}
            <span className="font-semibold">APIs</span>, and{' '}
            <span className="font-semibold">AI workflows</span>. I turn complex systems into docs
            developers use.
          </p>

          <LogoStrip />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 mt-3 px-6 mx-auto w-full max-w-[1400px] md:px-12 lg:mt-0 lg:grid-cols-2">
        <Testimonials />

        <WorkSamples />

        <ProcessSection />

        <ExpertiseTabs />

        <CaseStudies />

        <Toolchain />
        <Industries />

        <ClosingCTA />
      </div>
    </main>
  );
}

const logos = [
  {
    name: 'Gnosis',
    stat: { value: '115k+', label: 'merchants' },
    light: GnosisLight,
    dark: GnosisDark,
    className: 'h-5 sm:h-[30px]',
  },
  {
    name: 'Chainlink',
    stat: { value: '25 to 35%', label: 'dev engagement up' },
    light: ChainlinkLight,
    dark: ChainlinkDark,
    className: 'h-[21px] sm:h-8',
  },
  {
    name: 'Myria',
    stat: { value: '70 to 80%', label: 'integration time down' },
    light: MyriaLight,
    dark: MyriaDark,
    className: 'h-[17px] sm:h-[26px]',
  },
  // the rings hang below "omise", so the logo moves down to put the lettering level with the others
  {
    name: 'OMG Network',
    stat: { value: 'Reddit Bake-Off', label: 'highest ranking' },
    light: OmiseGoLight,
    dark: OmiseGoDark,
    className: 'h-[23px] translate-y-[5px] sm:h-[35px] sm:translate-y-[7px]',
  },
  {
    name: 'Paytomat',
    stat: { value: 'NCR + Poster', label: 'POS providers' },
    light: PaytomatLight,
    dark: PaytomatDark,
    className: 'h-[22px] sm:h-[30px]',
  },
];

function LogoStrip() {
  return (
    <ul className="col-span-full grid w-full grid-cols-3 items-start gap-x-3 gap-y-6 sm:gap-x-4 sm:gap-y-8 lg:grid-cols-5">
      {logos.map((logo) => (
        <li key={logo.name} className="flex flex-col items-center gap-1.5 text-center sm:gap-3">
          <div className="flex h-7 items-center sm:h-9">
            <Image
              src={logo.light}
              alt={logo.name}
              className={cn('w-auto dark:hidden', logo.className)}
            />
            <Image
              src={logo.dark}
              alt={logo.name}
              className={cn('hidden w-auto dark:block', logo.className)}
            />
          </div>
          <p className="font-mono text-xs text-fd-muted-foreground">
            <span className="block text-sm font-bold sm:text-base text-fd-foreground">
              {logo.stat.value}
            </span>
            {logo.stat.label}
          </p>
        </li>
      ))}
    </ul>
  );
}

const testimonials = [
  {
    user: 'Kasima Tharnpipitchai',
    role: 'Chief Technology Officer, OMG Network',
    image: KasimaImage,
    message: `Dmytro worked with us at OMG Network as a technical writer. He took our developer portal and reworked how we maintained it, so the documentation actually kept pace with how fast the product was evolving.

He also put together sample code and small demo apps that helped partners integrate on their own. I remember the Bitfinex team going through the integration without any major questions for us, which says a lot about how clear the docs were.

He also did a lot of the work on the spec for our Community Points Engine, which we submitted as part of Reddit's scaling competition. He wasn't the lead on that project, but he pulled a lot of it together and made sure it actually read well and made sense to people outside our team.

Dmytro is easy to work with, reliable, and just gets things done without needing a lot of hand-holding. Great person to have on a team.`,
  },
  {
    user: 'Stephen Fluin',
    role: 'Head of Developer Relations, Chainlink',
    image: StephenImage,
    message: `Dmytro is an excellent communicator and documentation expert.

His technical depth and expertise ensure that documentation he owns are technically correct and well-informed with code samples, taking on the heart of developer documentation.

Combining this with his empathy means that he's an asset to any DevRel / API team.`,
  },
  {
    user: 'Pong Cheecharern',
    role: 'Technical Product Manager, OMG Network',
    image: PongImage,
    message: `Dmytro is a strong technical writer, developer relations and an all rounded software specialist that can wear multiple different hats.

He is not afraid to jump in with high ownership and get a good grasp of difficult technical domain.

His high bar for technical writing quality, obsession with good developer experience and ability to work autonomously can be a force multiplier that gives your software product a polish required for good integrations experience.`,
  },
  {
    user: 'Khang Mai',
    role: 'Lead Software Engineer, Myria',
    image: KhangImage,
    message: `I had the pleasure of working with Dmytro during our time at Myria, where we built our SDK ecosystem and developer experience from the ground up.

D consistently demonstrated strong technical curiosity, deep research skills, and an excellent ability to translate complex technical concepts into clear and practical documentation.

He didn't just document feature, he invested time in understanding the underlying architecture, developer workflows, and potential challenges that users might face.

His contributions to our SDK documentation, technical guides, and sample implementations played a significant role in helping developers onboard quickly and successfully integrate with core platform. Beyond his technical writing expertise, he regularly brought valuable insights and thoughtful suggestions that improved both the developer experience and the overall quality of our technical resources.

I would highly recommend D to any team looking for a technical writer who can effectively bridge the gap between engineering and developers while maintaining a strong technical foundation.`,
  },
];

function Testimonials() {
  return (
    <>
      <div className="relative col-span-full overflow-hidden rounded-2xl">
        <Marquee className="p-6">
          {testimonials.map((item) => (
            <div
              key={item.user}
              className="flex w-[320px] shrink-0 flex-col rounded-xl border bg-fd-card text-landing-foreground p-4 shadow-lg max-h-[360px]"
            >
              <p className="min-h-0 flex-1 overflow-y-auto pr-1 text-sm whitespace-pre-wrap">
                {item.message}
              </p>
              <div className="mt-auto flex shrink-0 flex-row items-center gap-2 pt-4">
                <Image
                  src={item.image}
                  alt={item.user}
                  width={32}
                  height={32}
                  className="size-8 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-medium">{item.user}</p>
                  <p className="text-xs text-fd-muted-foreground">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </>
  );
}

function WorkSamples() {
  return (
    <>
      <div
        className={cn(
          cardVariants({
            className: 'flex items-center justify-center overflow-hidden p-0',
          }),
        )}
      >
        <PreviewImages />
      </div>
      <div className={cn(cardVariants(), 'flex flex-col')}>
        <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
          Documentation built for both humans and agents
        </h3>
        <p className="mb-4">
          All samples include reusable code, verified output, and context explaining the decisions
          behind it.
        </p>
        <p className="mb-6">
          Each piece is clear enough for a developer reading through it, and structured for AI
          agents to consume directly.
        </p>
        <Link href="/portfolio" className={cn(buttonVariants({ className: 'w-fit' }))}>
          Browse Portfolio
        </Link>
      </div>
    </>
  );
}

function ProcessSection() {
  return (
    <div className="col-span-full mt-6">
      <ProcessStrip />
    </div>
  );
}

function ExpertiseTabs() {
  return (
    <Writing
      tabs={{
        writer: (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <ServerCodeBlock
              code={` 
openapi: 3.1.0
info:
  version: 1.0.0
  title: Child chain API
  description: |
    The API for the child chain.
    For a complete list of error codes, see the error code documentation.
  contact:
    name: OMG Network
    email: engineering@omg.network
  license:
    name: 'Apache 2.0: https://www.apache.org/licenses/LICENSE-2.0'
    url: 'https://omg.network/'
tags:
  - name: Block
    description: Block related API.
  - name: Transaction
    description: Transaction related API.
  - name: Fees
    description: Fees related API.
servers:
  - url: 'http://localhost:9656/'
paths:
  /alarm.get:
    get:
      tags:
        - Alarm
      summary: 'Provide alarms for system memory, CPU, and storage usage'
                `}
              lang="yaml"
            />
            <div className="max-lg:row-start-1">
              <h3 className={cn(headingVariants({ variant: 'h3', className: 'my-4' }))}>
                API &amp; SDK References
              </h3>
              <p>
                Structured and tied to request/response examples. Developers find what they need
                without reading everything.
              </p>
              <ul className="text-xs list-disc list-inside mt-8 space-y-1">
                <li>REST &amp; WebSocket endpoint coverage</li>
                <li>Typed SDK method signatures</li>
                <li>Error codes and edge-case notes</li>
                <li>OpenAPI / Swagger spec authoring</li>
                <li>Versioned changelogs</li>
              </ul>
            </div>
          </div>
        ),
        developer: (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <ServerCodeBlock
              code={`
import {
  ProjectManager,
  UpdateProjectParams,
  ProjectResponse
} from "myria-core-sdk";
import config from "../config";

(async (): Promise<void> => {
  const starkKey: string = config.stark_key;
  const env = config.environment;

  const projectManager: ProjectManager = new ProjectManager(env);
  const projectId: number = config.project_id;

  const params: UpdateProjectParams = {
    id: projectId,
    name: "PROJECT_NAME",
    companyName: "COMPANY_NAME",
    contactEmail: "COMPANY_EMAIL",
    starkKey: starkKey,
  };

  console.log("Updating the project...");
  const updatedProjectResponse: ProjectResponse = await projectManager.updateProject(params);

  console.log("Updated project response:");
  console.log(JSON.stringify(updatedProjectResponse, null, 2));
})();
                `}
              lang="typescript"
            />
            <div className="max-lg:row-start-1">
              <h3 className={cn(headingVariants({ variant: 'h3', className: 'my-4' }))}>
                CLIs &amp; Sample Apps
              </h3>
              <p>
                Runnable code. I build minimal working apps that the reader can clone, run, and
                adapt, with no guessing from incomplete snippets.
              </p>
              <ul className="text-xs list-disc list-inside mt-8 space-y-1">
                <li>Structured CLIs</li>
                <li>GitHub-hosted sample repos</li>
                <li>Environment setup &amp; troubleshooting</li>
                <li>Annotated source code</li>
              </ul>
            </div>
          </div>
        ),
        automation: (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <ServerCodeBlock
              code={`
---
title: FlightAware Chainlink (Testnet)
description: FlightAware Chainlink (Testnet) Tutorial
---

This Chainlink has a dedicated connection to [FlightAware](https://uk.flightaware.com/).

### Steps for using this oracle

1.  **Write and deploy** your Chainlink contract using the network details provided.
2.  **Fund** the contract with [LINK](https://docs.chain.link/resources/link-token-contracts).
3.  **Call** your request method.

---

### Chainlink Network Details

Use the following addresses and Job IDs for the Kovan network to create requests:

*   **LINK Token address:** 0xa36085f69e2889c224210f603d836748e7dc0088
*   **Oracle address:** 0x2f90A6D021db21e1B2A077c5a37B3C7E75D15b7e
*   **JobID:** a644d4e30977459d9a596bef89c09e71
*   **Sleep JobID:** f0003b2c52024e7fa931d6ee9a947c87

---

### Create your Chainlink contract

To inherit Chainlink behavior, you must import ChainlinkClient.sol.

Basic Contract Structure (Solidity 0.6.0):

\`\`\`solidity
pragma solidity ^0.6.0; 

import "@chainlink/contracts/src/v0.6/ChainlinkClient.sol"; 

contract FlightAwareChainlink is ChainlinkClient {
  uint256 oraclePayment;

  constructor(uint256 _oraclePayment) public {     
      setPublicChainlinkToken();     
      oraclePayment = _oraclePayment;   
  }   
  // Additional functions here...
}
\`\`\``}
              lang="mdx"
            />
            <div className="max-lg:row-start-1">
              <h3 className={cn(headingVariants({ variant: 'h3', className: 'my-4' }))}>
                Guides &amp; Tutorials
              </h3>
              <p>
                End-to-end narratives that take a developer to a working integration. Concept first,
                then code, with troubleshooting throughout.
              </p>
              <ul className="text-xs list-disc list-inside mt-8 space-y-1">
                <li>Use-case walkthroughs (wallet, exchange, bridge)</li>
                <li>Quickstarts with copy-paste readiness</li>
                <li>How-tos for ops &amp; DevOps tasks</li>
                <li>Product specs &amp; feature documentation</li>
                <li>Blog posts &amp; protocol announcements</li>
              </ul>
            </div>
          </div>
        ),
      }}
    />
  );
}

const caseStudies: {
  icon: typeof GlobeIcon;
  client: string;
  category: string;
  headline: string;
  body: string;
  href?: string;
}[] = [
  {
    icon: CodeIcon,
    client: 'Gnosis',
    category: 'Payments · API Reference · SDK Docs',
    headline: '115k+ merchants onboarded',
    body: `Gnosis Pay had no API reference for merchants and integrators to build against. I wrote the original one from zero, documenting real payment flows from the first API call to live transactions. After it went public, 115k+ merchants onboarded and processed $200M+ in volume. On the Circles product, I wrote 70% of the SDK documentation, which cut partner integration time by 50 to 60%.`,
    href: `https://docs.gnosispay.com/api-reference/`,
  },
  {
    icon: LayoutIcon,
    client: 'QVAC / Tether',
    category: 'Coding Academy · Pears · Desktop App',
    headline: '100+ interactive lessons published',
    body: `Many coding schools approached Tether, but none could provide what it needed: open-weight models management and offline code execution. The courses that they had in mind depends on both, so Tether still had no solution that could teach its products. I built the academy as a desktop app on the same stack the team uses and wrote over 100 QVAC lessons, each with a tutorial and a code sample you can run on your own or remote device via secure pairing.`,
    href: '/portfolio/case-studies/p2p-academy/',
  },
  {
    icon: GlobeIcon,
    client: 'OMG Network',
    category: 'L2 Infrastructure · Docs-as-code · Samples App · Product Spec',
    headline: 'Integration time: 2 hours → 3 minutes',
    body: `OMG Network's Plasma-chain docs couldn't keep pace with a protocol under active development and partners had no single path through an integration. I rebuilt the Docusaurus portal on a docs-as-code workflow, built a JavaScript samples app covering every omg-js operation, wrote end-to-end use-case guides for exchanges and wallets (cutting integration time 60 to 70%), and authored the Community Points Engine technical specification, which received the highest ranking in Reddit's Great Scaling Bake-Off.`,
    href: '/portfolio/case-studies/omg-network/',
  },
  {
    icon: BookOpenIcon,
    client: 'Chainlink',
    category: 'Developer Portal · Guides & Tutorials · Community',
    headline: 'Support volume down 30 to 40%',
    body: `Chainlink's portal was a closed Read the Docs site with no path for community contributions. I helped migrate it to an open-source Eleventy site, then wrote integration guides for every new data feed and new features as ther were released: price and data feeds, L2 sequencer health, job requests, Automation upkeep, etc. I also participated during hackathons and Discord to feed developer friction back into the docs rather than answering the same questions one at a time.`,
    href: '/portfolio/case-studies/chainlink/',
  },
  {
    icon: TerminalIcon,
    client: 'Myria',
    category: 'SDK References · Sample App · Developer Portal',
    headline: 'Partner integration time dropped 70 to 80%',
    body: `Myria had no public developer documentation when I joined. Partners depended entirely on direct access to the engineering team. I built the portal from scratch, including SDK references, a Stark key SDK helper, a TypeScript samples app with runnable examples for every core flow, and a quickstart for new partners. Within the first few weeks, the portal attracted partners including AB de Villiers, LeapBlock Studios, and Crystal of Fate.`,
    href: '/portfolio/case-studies/myria/',
  },
  {
    icon: FileTextIcon,
    client: 'Paytomat',
    category: 'Content Strategy · API Docs · POS Integrations',
    headline: 'Audience engagement up 35 to 45% in the first few weeks',
    body: `Paytomat built crypto POS infrastructure for merchants and needed to build an audience around it while simultaneously managing API docs for live integrations with NCR, Poster, and 1C. I ran the content strategy that grew engagement, contributed to two whitepapers that raised interest among non-technical clients by 30 to 40%, and kept the Console Panel REST API documentation accurate across three concurrent partner integrations. I also represented Paytomat at Malaysia's MaGIC Accelerator Program and numerous conferences for more than two years.`,
    href: '/portfolio/case-studies/paytomat/',
  },
];

function CaseStudies() {
  return (
    <>
      <h2
        className={cn(
          headingVariants({
            variant: 'h2',
            className: 'mt-6 -mb-2 text-center col-span-full',
          }),
        )}
      >
        Case studies
      </h2>

      {caseStudies.map((study) => {
        const Icon = study.icon;
        return (
          <div key={study.client} className={cn(cardVariants(), 'flex flex-col')}>
            <div className="flex items-center gap-3 mb-4">
              <Icon className="size-5 shrink-0 text-fd-muted-foreground" />
              <span className="text-xs font-mono text-fd-muted-foreground uppercase tracking-wider">
                {study.category}
              </span>
            </div>
            <p className="mb-2 font-head text-xs font-bold">
              {study.href ? (
                <Link href={study.href} className="underline-offset-4 hover:underline">
                  {study.client}
                </Link>
              ) : (
                study.client
              )}
            </p>
            <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-3' }))}>
              {study.headline}
            </h3>
            <p className="text-fd-muted-foreground leading-relaxed">{study.body}</p>
          </div>
        );
      })}
    </>
  );
}

function Toolchain() {
  const tools = [
    { name: 'Git & GitHub', description: 'Docs-as-code version control and PR reviews.' },
    { name: 'MDX / Markdown', description: 'Content authoring with embedded components.' },
    { name: 'OpenAPI / Swagger', description: 'Spec-first API documentation and validation.' },
    { name: 'TypeScript', description: 'Typed SDK references and runnable samples.' },
    { name: 'React', description: 'Interactive components for docs sites.' },
    { name: 'Solidity', description: 'Smart contract code in guides and tutorials.' },
    { name: 'Docusaurus', description: 'Static doc sites for open-source and developer portals.' },
    { name: 'Mintlify', description: 'Modern hosted docs for API-first products.' },
    { name: 'Fumadocs', description: 'Next.js-native documentation framework.' },
  ];

  return (
    <>
      <h2
        className={cn(
          headingVariants({
            variant: 'h2',
            className: 'mt-6 -mb-2 text-center col-span-full',
          }),
        )}
      >
        Toolchain
      </h2>

      <div className="relative col-span-full min-h-[250px] px-2 py-6 rounded-2xl z-2 border shadow-md overflow-hidden">
        <Image
          src={StoryImage}
          alt=""
          className="absolute inset-0 size-full -z-1 pointer-events-none object-cover object-top rounded-2xl"
        />

        <div className="w-full m-auto max-w-[500px] text-start shadow-xl p-4 bg-fd-card/80 backdrop-blur-md rounded-xl border shadow-black/50 dark:bg-fd-card/50">
          <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-3' }))}>
            Docs as code.
          </h3>
          <p className="text-sm mb-4 text-fd-muted-foreground">
            Every doc I produce lives in version control, is published through CI, and is reviewed
            like code. Documentation stays in sync with the product.
          </p>
          <Link
            href="/portfolio"
            className={cn(buttonVariants({ variant: 'primary', className: 'text-sm py-2' }))}
          >
            See examples
          </Link>
        </div>
      </div>

      <div
        className={cn(
          cardVariants({
            className: 'relative flex flex-col overflow-hidden z-2',
          }),
        )}
      >
        <LayoutIcon className="mb-4 text-fd-muted-foreground" />
        <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
          Platforms I work with
        </h3>
        <p className="mb-8 text-fd-muted-foreground">
          I work with static generators and hosted portals, and pick the right tool for your stack
          and constraints.
        </p>
        <div className="mt-auto flex flex-col gap-2 @container mask-[linear-gradient(to_bottom,white,transparent)]">
          {tools.map((item) => (
            <div
              key={item.name}
              className="flex flex-col text-sm gap-2 p-2 border border-dashed border-mark @lg:flex-row @lg:items-center last:@max-lg:hidden"
            >
              <p className="font-medium text-nowrap">{item.name}</p>
              <p className="text-xs flex-1 @lg:text-end text-fd-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className={cn(cardVariants(), 'flex flex-col')}>
        <CodeIcon className="mb-4 text-fd-muted-foreground" />
        <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
          QA-like mindset
        </h3>
        <p className="mb-6 text-fd-muted-foreground">
          I test every API endpoint, CLI command, and code sample against a working environment
          before it appears in the docs. If it doesn't run, it isn't published.
        </p>
        <ServerCodeBlock
          codeblock={{
            title: 'createWallet.ts',
          }}
          code={`
export async function createWallet(opts: CreateWalletOptions): Promise<void> {
  const network = resolveNetwork(opts.network);

  const words    = await mnemonicNew(24);
  const mnemonic = words.join(' ');
  const keyPair  = await mnemonicToPrivateKey(words);
  const wallet = WalletContractV5R1.create({
    workchain: 0,
    publicKey: keyPair.publicKey,
    walletId: { networkGlobalId: config.networks[network].globalId },
  });

  const address    = formatAddress(wallet.address, network);
  const bounceable = formatAddressBounceable(wallet.address, network);

  console.log('New TON wallet created');
}
            `}
          lang="javascript"
        />
      </div>
    </>
  );
}

function Industries() {
  const domains = [
    {
      icon: ZapIcon,
      name: 'Fintech and Payments',
      description: 'Stablecoins, POS systems, payment APIs, merchant integrations.',
    },
    {
      icon: GlobeIcon,
      name: 'Infrastructure',
      description: 'Node setup and management, VPS configuration.',
    },
    {
      icon: TerminalIcon,
      name: 'API-first Startups',
      description:
        'Developer portals, REST references, and onboarding flows for fast-moving teams.',
    },
    {
      icon: BookOpenIcon,
      name: 'AI Workflows',
      description: 'LLM-powered toolchains, agent frameworks, and AI-assisted developer tooling.',
    },
  ];

  return (
    <>
      <h2
        className={cn(
          headingVariants({
            variant: 'h2',
            className: 'mt-6 -mb-2 text-center col-span-full',
          }),
        )}
      >
        Domains I know
      </h2>

      {domains.map((d) => {
        const Icon = d.icon;
        return (
          <div key={d.name} className={cn(cardVariants(), 'flex flex-col')}>
            <Icon className="mb-4 text-fd-muted-foreground" />
            <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-4' }))}>{d.name}</h3>
            <p className="text-fd-muted-foreground">{d.description}</p>
          </div>
        );
      })}
    </>
  );
}

function ClosingCTA() {
  return (
    <>
      <h2
        className={cn(
          headingVariants({
            variant: 'h2',
            className: 'mt-6 -mb-2 text-center col-span-full',
          }),
        )}
        id="contact"
      >
        Let's work together
      </h2>

      <div className={cn(cardVariants({ className: 'flex flex-col' }))}>
        <h3 className={cn(headingVariants({ variant: 'h3', className: 'mb-6' }))}>
          Ready when you are.
        </h3>
        <p className="mb-8 text-fd-muted-foreground">
          Got a docs project, an API that needs a reference, or a developer portal that needs
          rebuilding? Send me a note. I respond within 24 hours.
        </p>
        <div className="flex flex-row flex-wrap gap-2">
          <a
            href="mailto:thisonedev.md@gmail.com"
            className={cn(buttonVariants({ variant: 'primary' }))}
          >
            Email Me
          </a>
          <a
            href="https://www.linkedin.com/in/thisonedev/"
            rel="noreferrer noopener"
            target="_blank"
            className={cn(buttonVariants({ variant: 'secondary' }))}
          >
            DM on LinkedIn
          </a>
          <Link href="/portfolio" className={cn(buttonVariants({ variant: 'secondary' }))}>
            View Portfolio
          </Link>
        </div>
      </div>

      <div
        className={cn(
          cardVariants({
            className: 'flex flex-col p-0 pt-8',
          }),
        )}
      >
        <h2 className="mb-4 px-4 text-center font-head text-2xl font-extrabold text-balance uppercase lg:text-3xl">
          Great docs = more clients
        </h2>
        <p className="text-center font-mono text-xs opacity-50 mb-8">
          and no, you can't automate everything yet.
        </p>
        <div className="h-[200px] mt-auto overflow-hidden p-8 bg-gradient-to-b from-mark/10">
          <div className="mx-auto bg-radial-[circle_at_0%_100%] from-60% from-transparent to-mark size-[500px] rounded-full" />
        </div>
      </div>
    </>
  );
}
