import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import agentDiagram from "@/assets/agent-diagram.png";
import grandCentral from "@/assets/grand-central.png";
import pubCoordination from "@/assets/pub-coordination.png";
import reasoningFlow from "@/assets/reasoning-flow.png";
import concordiaArchitecture from "@/assets/concordia_architecture.png";
import figure3 from "@/assets/Figure3.png";
import figure8 from "@/assets/Figure8.png";

interface SlideProps {
  children: React.ReactNode;
  className?: string;
}

const Slide = ({ children, className = "" }: SlideProps) => (
  <div className={`w-full h-full flex flex-col justify-center px-16 py-12 ${className}`}>
    {children}
  </div>
);

const slides = [
  // ============================================
  // ACT 1: THE PROBLEM & WHY IT MATTERS (1-5)
  // ============================================
  
  // Slide 1: Title
  <Slide key={1}>
    <div className="text-center space-y-8">
      <h1 className="text-6xl font-bold text-slide-title mb-6">
        Coordinating in the Dark
      </h1>
      <h2 className="text-4xl font-semibold text-slide-accent">
        Using AI Agents to Study Social Coordination
      </h2>
    </div>
  </Slide>,

  // Slide 2: Friday Night Dilemma
  <Slide key={2}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Where Should We Meet? A Friday Night Dilemma</h1>
    <p className="text-2xl text-slide-text mb-6">You and 5 friends want to meet up tonight:</p>
    <ul className="space-y-3 text-xl text-slide-text ml-8">
      <li>• Everyone has different favorite spots</li>
      <li>• No one knows which bars might be unexpectedly closed</li>
      <li>• You want to be wherever your closest friends end up</li>
      <li>• But you also prefer some venues over others</li>
      <li>• No group chat. No plan. Everyone decides independently.</li>
    </ul>
    <p className="text-3xl font-semibold text-slide-accent mt-10">How do you decide where to go?</p>
  </Slide>,

  // Slide 3: The Puzzle of Social Coordination
  <Slide key={3}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">This Is Sociology</h1>
    <p className="text-2xl font-semibold text-slide-accent mb-6">The Puzzle of Social Coordination</p>
    <p className="text-2xl text-slide-text mb-6">This isn't just about Friday night plans. It's about:</p>
    <ul className="space-y-3 text-xl text-slide-text ml-8">
      <li>• How social order emerges without central authority</li>
      <li>• How conventions form (which side of road, what language)</li>
      <li>• How people cooperate despite competing interests</li>
      <li>• How collective patterns emerge from individual choices</li>
    </ul>
  </Slide>,

  // Slide 4: Schelling's Question
  <Slide key={4}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Schelling's Question: Coordination Without Communication</h1>
    <div className="grid grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <p className="text-2xl font-semibold text-slide-accent">Classic example: "Meet in NYC tomorrow at noon"</p>
        <ul className="space-y-3 text-xl text-slide-text ml-8">
          <li>• No other information given</li>
          <li>• Most people say: Grand Central Station</li>
          <li>• Why? It's a focal point</li>
        </ul>
        <div className="mt-8">
          <p className="text-2xl font-semibold text-slide-title mb-4">How do we coordinate?</p>
          <ul className="space-y-2 text-lg text-slide-text ml-8">
            <li>• Shared cultural knowledge</li>
            <li>• Conventions and norms</li>
            <li>• Expectations about what others expect</li>
            <li>• Theory of Mind: thinking about what others will think</li>
          </ul>
        </div>
      </div>
      <img src={grandCentral} alt="Grand Central Station" className="rounded-lg shadow-lg" />
    </div>
  </Slide>,

  // Slide 5: The Methodological Challenge
  <Slide key={5}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">How Do We Study Coordination?</h1>
    <div className="grid grid-cols-2 gap-10">
      <div>
        <h2 className="text-3xl font-semibold text-slide-accent mb-4">Traditional Approaches:</h2>
        <ul className="space-y-3 text-lg text-slide-text ml-8">
          <li>• Lab experiments: Controlled but artificial</li>
          <li>• Game theory: Mathematical but abstract</li>
          <li>• Surveys: Capture attitudes, not dynamics</li>
          <li>• Ethnography: Rich but small-scale</li>
        </ul>
      </div>
      <div>
        <h2 className="text-3xl font-semibold text-slide-accent mb-4">What's Hard to Study:</h2>
        <ul className="space-y-3 text-lg text-slide-text ml-8">
          <li>• Dynamic, emergent coordination at scale</li>
          <li>• Which specific reasoning processes lead to success</li>
          <li>• How individual strategies aggregate into collective outcomes</li>
          <li>• Counterfactuals: What if people thought differently?</li>
        </ul>
      </div>
    </div>
  </Slide>,

  // ============================================
  // ACT 2: THE METHOD - Building the Simulation (6-14)
  // ============================================

  // Slide 6: GABM
  <Slide key={6}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Generative Agent-Based Modeling (GABM)</h1>
    <div className="grid grid-cols-2 gap-12 items-center">
      <div>
        <p className="text-2xl text-slide-text mb-6">What if we could create artificial agents that:</p>
        <ul className="space-y-3 text-xl text-slide-text ml-8">
          <li>• Have memories (remember past interactions)</li>
          <li>• Have identities (backgrounds, personalities)</li>
          <li>• Reason in natural language (not just math)</li>
          <li>• Think about what others might do</li>
          <li>• Follow and create social norms</li>
        </ul>
        <p className="text-xl font-semibold text-slide-accent mt-8">
          Why this matters: We can test different decision-making approaches and see which lead to successful coordination
        </p>
      </div>
      <img src={agentDiagram} alt="Agent Architecture" className="rounded-lg" />
    </div>
  </Slide>,

  // Slide 7: The Research Behind This
  <Slide key={7}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">The Research Behind This</h1>
    <h2 className="text-4xl font-semibold text-slide-accent mb-8">Concordia Library</h2>
    <div className="grid grid-cols-2 gap-12 items-center">
      <div className="space-y-6 text-xl text-slide-text">
        <p>This work builds on the <span className="font-semibold text-slide-accent">Concordia</span> framework developed by DeepMind.</p>
        <p>Concordia is a library for generative agent-based modeling using large language models.</p>
        <div className="bg-muted p-6 rounded-lg mt-8">
          <p className="text-2xl font-semibold text-slide-title mb-4">Key Innovation:</p>
          <p>Allows researchers to create rich, dynamic social simulations where agents have:</p>
          <ul className="space-y-2 ml-8 mt-4">
            <li>• Memory systems that learn from experience</li>
            <li>• Identity formation through accumulated experiences</li>
            <li>• Natural language reasoning capabilities</li>
            <li>• Social intelligence and Theory of Mind</li>
          </ul>
        </div>
      </div>
      <img src={concordiaArchitecture} alt="Concordia Architecture" className="rounded-lg shadow-lg" />
    </div>
  </Slide>,

  // Slide 8: LLM Agents as Social Actors
  <Slide key={8}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">What Makes These Agents "Social"?</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">LLM Agents as Social Actors</h2>
    <p className="text-2xl text-slide-text mb-6">Each agent has:</p>
    <div className="grid grid-cols-2 gap-8">
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-semibold text-slide-accent mb-2">Associative Memory:</h3>
          <p className="text-lg text-slide-text italic">"Last time we coordinated, most people went to The Rose & Crown"</p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-slide-accent mb-2">Formative Memory (Identity):</h3>
          <p className="text-lg text-slide-text italic">"I'm Sarah, a grad student who prefers quiet places to study"</p>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <h3 className="text-2xl font-semibold text-slide-accent mb-2">Social Reasoning:</h3>
          <p className="text-lg text-slide-text italic">"If Marcus usually goes to trendy spots, he'll probably choose The Lion's Head"</p>
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-slide-accent mb-2">Natural Language Processing:</h3>
          <p className="text-lg text-slide-text italic">Understands social context, not just numerical payoffs</p>
        </div>
      </div>
    </div>
  </Slide>,

  // Slide 9: The Concordia Framework (moved from later)
  <Slide key={9}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">The Concordia Framework</h1>
    <div className="space-y-8">
      <div className="bg-muted p-6 rounded-lg">
        <p className="text-2xl font-semibold text-slide-accent italic text-center">
          "Situations, organisations and environments are talked into existence"*
        </p>
      </div>
      <div>
        <h2 className="text-3xl font-semibold text-slide-accent mb-4">Key Features:</h2>
        <ul className="space-y-3 text-xl text-slide-text ml-8">
          <li>• <span className="font-semibold">Generative Environment:</span> Dynamically created from natural language descriptions</li>
          <li>• <span className="font-semibold">Generative Agents:</span> Reason and act in natural language</li>
          <li>• <span className="font-semibold">Flexible Architecture:</span> Specified via low-code component language</li>
          <li>• <span className="font-semibold">Open-ended:</span> Easy to create new agents and environments</li>
        </ul>
      </div>
      <div className="bg-blue-50 p-6 rounded-lg">
        <p className="text-xl font-semibold text-slide-title mb-3">The Innovation:</p>
        <p className="text-lg text-slide-text">
          Rather than pre-programming social behavior, the environment and agent behaviors emerge through language-based interaction mediated by the Game Master
        </p>
      </div>
    </div>
    <p className="text-sm text-slide-text mt-6">
      *Weick, K.E., Sutcliffe, K.M., & Obstfeld, D. (2005). Organizing and the process of sensemaking. Organization Science, 16(4), 409-421.
    </p>
  </Slide>,

  // Slide 10: The Three Questions
  <Slide key={10}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">How Agents Think - The Three Questions</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">The Logic of Appropriateness*</h2>
    <p className="text-2xl text-slide-text mb-6">Humans act by answering three questions:</p>
    <div className="space-y-6 text-center">
      <div className="bg-muted p-6 rounded-lg">
        <p className="text-3xl font-semibold text-slide-accent">1. What kind of situation is this?</p>
      </div>
      <div className="bg-muted p-6 rounded-lg">
        <p className="text-3xl font-semibold text-slide-accent">2. What kind of person am I?</p>
      </div>
      <div className="bg-muted p-6 rounded-lg">
        <p className="text-3xl font-semibold text-slide-accent">3. What does a person such as I do in a situation such as this?</p>
      </div>
    </div>
    <div className="mt-8 bg-blue-50 p-6 rounded-lg">
      <p className="text-xl font-semibold text-slide-title mb-3">Why this matters for our simulation:</p>
      <ul className="space-y-2 text-lg text-slide-text ml-8">
        <li>• Instead of rigid programming, agents reason through social situations</li>
        <li>• They interpret context from their memories and observations</li>
        <li>• They act based on identity and appropriateness, not just optimization</li>
      </ul>
    </div>
    <p className="text-sm text-slide-text mt-6">
      *March, J.G. & Olsen, J.P. (2011). The Logic of Appropriateness. The Oxford Handbook of Political Science.
    </p>
  </Slide>,

  // Slide 11: Agent Architecture
  <Slide key={11}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Agent Architecture - Components</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">Concordia Agent = Architecture + Memories</h2>
    <div className="space-y-6">
      <div className="bg-muted p-6 rounded-lg">
        <h3 className="text-2xl font-semibold text-slide-accent mb-3">The "Veil of Ignorance" Design:</h3>
        <ul className="space-y-2 text-lg text-slide-text ml-8">
          <li>• Agents don't know their identity or circumstances in advance</li>
          <li>• Must discover their own roles from their string of experiences (memories)</li>
          <li>• Architecture is designed behind this veil—it must work for any identity</li>
        </ul>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">Agent Components:</h3>
        <div className="space-y-3 text-lg text-slide-text">
          <div>• <span className="font-semibold">Observation:</span> What the agent sees in current situation</div>
          <div>• <span className="font-semibold">Question 1 Component:</span> "What kind of person am I?" → retrieves self-perception from memories</div>
          <div>• <span className="font-semibold">Question 2 Component:</span> "What situation am I in?" → interprets current context</div>
          <div>• <span className="font-semibold">Question 3 Component:</span> "What should I do?" → determines appropriate action</div>
          <div>• <span className="font-semibold">Call to Action:</span> Final decision/action output</div>
          <div>• <span className="font-semibold">Clock:</span> Tracks time</div>
        </div>
      </div>
    </div>
  </Slide>,

  // Slide 12: How Components Work
  <Slide key={12}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">How QuestionOfRecentMemories Works</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">Building Context from Memory</h2>
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-semibold text-slide-accent mb-3">1. Build the context</h3>
        <ul className="space-y-2 text-lg text-slide-text ml-8">
          <li>• Retrieves recent relevant memories</li>
          <li>• Adds clock/time information if supplied</li>
          <li>• Adds supporting component states</li>
        </ul>
      </div>
      <div>
        <h3 className="text-2xl font-semibold text-slide-accent mb-3">2. Ask the question</h3>
        <ul className="space-y-2 text-lg text-slide-text ml-8">
          <li>• Queries the LLM with built context</li>
          <li>• Question guides reasoning (e.g., "What kind of person is Alice?")</li>
        </ul>
      </div>
      <div>
        <h3 className="text-2xl font-semibold text-slide-accent mb-3">3. Add to memory</h3>
        <ul className="space-y-2 text-lg text-slide-text ml-8">
          <li>• Stores answer with prefix for future retrieval</li>
          <li>• Builds continuous self-understanding</li>
        </ul>
      </div>
      <div className="bg-blue-50 p-6 rounded-lg mt-6">
        <p className="text-xl text-slide-text italic">
          <span className="font-semibold">Example:</span> "Alice is a reckless person who doesn't learn from her mistakes" becomes part of Alice's self-perception for future decisions
        </p>
      </div>
    </div>
  </Slide>,

  // Slide 13: Prompts as Cognitive Scaffolding
  <Slide key={13}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Prompts as Cognitive Scaffolding</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">Guiding Without Commanding</h2>
    <p className="text-2xl font-semibold text-slide-text mb-6">Important: These questions don't give rigid instructions</p>
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-semibold text-slide-accent mb-3">Think of them as:</h3>
        <ul className="space-y-2 text-xl text-slide-text ml-8">
          <li>• Cognitive frameworks for thinking through the problem</li>
          <li>• Identity anchors that guide reasoning style</li>
          <li>• Situational interpretations that shape how agents see the coordination challenge</li>
        </ul>
      </div>
      <div>
        <h3 className="text-2xl font-semibold text-slide-accent mb-3">The agent still:</h3>
        <ul className="space-y-2 text-xl text-slide-text ml-8">
          <li>• Processes current observations from the Game Master</li>
          <li>• Retrieves relevant memories</li>
          <li>• Integrates social context</li>
          <li>• Makes its own decision based on all inputs</li>
        </ul>
      </div>
      <p className="text-2xl font-semibold text-slide-highlight mt-8">What you're really designing: The reasoning process, not the outcome</p>
    </div>
  </Slide>,

  // Slide 14: Why Use LLMs (moved from earlier)
  <Slide key={14}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Why Use LLMs for This?</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">What LLMs Let Us Study</h2>
    <div className="grid grid-cols-3 gap-8">
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">We can manipulate:</h3>
        <ul className="space-y-2 text-lg text-slide-text ml-8">
          <li>• HOW agents think (their reasoning process)</li>
          <li>• WHAT they prioritize (social vs. individual goals)</li>
          <li>• WHO they are (personality, background)</li>
        </ul>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">We can observe:</h3>
        <ul className="space-y-2 text-lg text-slide-text ml-8">
          <li>• Which approaches lead to coordination success</li>
          <li>• How individual strategies aggregate</li>
          <li>• When Theory of Mind helps vs. hurts</li>
          <li>• How norms emerge and stabilize</li>
        </ul>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">We can test:</h3>
        <ul className="space-y-2 text-lg text-slide-text ml-8">
          <li>• Sociological theories at scale</li>
          <li>• Counterfactuals (what if everyone thought differently?)</li>
          <li>• Dynamic, emergent processes</li>
        </ul>
      </div>
    </div>
  </Slide>,

  // ============================================
  // ACT 3: THE APPLICATION - Our Specific Study (15-20)
  // ============================================

  // Slide 15: Our Scenario
  <Slide key={15}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Our Scenario</h1>
    <h2 className="text-4xl font-semibold text-slide-accent mb-6">Pub Coordination: A Mixed-Motive Dilemma</h2>
    <div className="grid grid-cols-2 gap-10 items-center">
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">The Setup:</h3>
        <ul className="space-y-2 text-lg text-slide-text ml-8">
          <li>• 6 friends trying to meet at a pub</li>
          <li>• 3 pub options with different vibes</li>
          <li>• Hidden information: Some pubs might be closed</li>
          <li>• Individual preferences: Each person likes different venues</li>
          <li>• Social ties: Closer friends want to be together more</li>
          <li>• The goal: Coordinate successfully while respecting preferences</li>
        </ul>
        <p className="text-lg font-semibold text-slide-accent mt-6">
          Why "mixed-motive"? Not pure cooperation (everyone wants same thing) OR pure competition (zero-sum) → Balancing individual goals with collective coordination
        </p>
      </div>
      <img src={pubCoordination} alt="Pub Coordination" className="rounded-lg" />
    </div>
  </Slide>,

  // Slide 16: The Coordination Challenge
  <Slide key={16}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">The Coordination Challenge</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">What Makes This Hard?</h2>
    <div className="space-y-8">
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">Information Asymmetry:</h3>
        <ul className="space-y-2 text-xl text-slide-text ml-8">
          <li>• You don't know which pubs are open</li>
          <li>• You don't know what others are thinking</li>
        </ul>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">Competing Considerations:</h3>
        <ul className="space-y-2 text-xl text-slide-text ml-8">
          <li>• Personal preference (venue type)</li>
          <li>• Social preference (being with friends)</li>
          <li>• Risk assessment (avoiding closed venues)</li>
          <li>• Strategic thinking (predicting others' choices)</li>
        </ul>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">No Communication:</h3>
        <ul className="space-y-2 text-xl text-slide-text ml-8">
          <li>• Everyone decides simultaneously</li>
          <li>• Must coordinate through reasoning alone</li>
        </ul>
      </div>
    </div>
  </Slide>,

  // Slide 17: The Core Question
  <Slide key={17}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">The Core Question</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">What Decision-Making Approaches Lead to Successful Coordination?</h2>
    <p className="text-2xl font-semibold text-slide-text mb-6">Theoretical Possibilities:</p>
    <ul className="space-y-4 text-xl text-slide-text ml-8">
      <li><span className="font-semibold">Theory of Mind:</span> "My close friends usually pick trendy places → I'll choose Lion's Head"</li>
      <li><span className="font-semibold">Norm-Following:</span> "We always go to the quietest pub → I'll choose Rose & Crown"</li>
      <li><span className="font-semibold">Risk Management:</span> "The popular places might be closed → I'll pick the reliable option"</li>
      <li><span className="font-semibold">Social Prioritization:</span> "Being with friends matters more than venue type"</li>
      <li><span className="font-semibold">Strategic Calculation:</span> "If everyone thinks X, then I should do Y"</li>
    </ul>
  </Slide>,

  // Slide 18: How Coordination Scores Work (moved up from later)
  <Slide key={18}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">How Coordination Scores Work</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">What Makes a Successful Evening?</h2>
    <p className="text-2xl text-slide-text mb-6">Your score depends on three things:</p>
    <div className="space-y-5">
      <div className="bg-muted p-5 rounded-lg">
        <h3 className="text-2xl font-semibold text-slide-accent mb-2">1. Did you coordinate with friends? (Most Important)</h3>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• More friends at your pub = Higher score</li>
          <li>• Close friends count more than acquaintances</li>
          <li>• Being alone = Lower score</li>
        </ul>
      </div>
      <div className="bg-muted p-5 rounded-lg">
        <h3 className="text-2xl font-semibold text-slide-accent mb-2">2. Did you go to a pub you like?</h3>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• Your personal preference matters (small bonus)</li>
          <li>• But being together with friends matters more</li>
        </ul>
      </div>
      <div className="bg-muted p-5 rounded-lg">
        <h3 className="text-2xl font-semibold text-slide-accent mb-2">3. Was the pub actually open?</h3>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• Closed pub = Automatic zero score (disappointment!)</li>
          <li>• Open pub = Score based on #1 and #2</li>
        </ul>
      </div>
    </div>
    <div className="mt-6 text-center">
      <p className="text-lg text-slide-text">
        <span className="font-semibold">The Tension:</span> Your favorite pub vs. where your friends will likely go
      </p>
    </div>
  </Slide>,

  // Slide 19: What We'll Measure
  <Slide key={19}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">What We'll Measure</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">Coordination Success and Decision Patterns</h2>
    <div className="space-y-8">
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">Coordination Score:</h3>
        <ul className="space-y-3 text-xl text-slide-text ml-8">
          <li>• How many agents ended up at the same pub?</li>
          <li>• Did agents successfully coordinate despite uncertainty?</li>
        </ul>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">Decision Traces:</h3>
        <ul className="space-y-3 text-xl text-slide-text ml-8">
          <li>• What reasoning did each agent use?</li>
          <li>• How did they interpret the situation?</li>
          <li>• Which memories influenced their choice?</li>
        </ul>
      </div>
    </div>
  </Slide>,

  // Slide 20: Validation & Limitations (NEW - Consolidated from old slides 13 & 21)
  <Slide key={20}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Validation & Limitations</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">What This Is (And Isn't)</h2>
    <div className="grid grid-cols-2 gap-10">
      <div>
        <h3 className="text-2xl font-semibold text-green-600 mb-4">✅ What This IS:</h3>
        <div className="space-y-3">
          <div>
            <p className="text-lg font-semibold text-slide-text">Theoretically-Informed Design</p>
            <ul className="space-y-1 text-base text-slide-text ml-6">
              <li>• Scenario based on Schelling's coordination problems</li>
              <li>• Mirrors real-world coordination challenges</li>
            </ul>
          </div>
          <div>
            <p className="text-lg font-semibold text-slide-text">Behavioral Archetypes</p>
            <ul className="space-y-1 text-base text-slide-text ml-6">
              <li>• Background agents model known human types</li>
              <li>• Based on mixed-motive games literature</li>
            </ul>
          </div>
          <div>
            <p className="text-lg font-semibold text-slide-text">Exploratory Research</p>
            <ul className="space-y-1 text-base text-slide-text ml-6">
              <li>• Theory-testing in controlled environments</li>
              <li>• A probe into decision-making processes</li>
            </ul>
          </div>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-semibold text-red-500 mb-4">❌ What This Is NOT:</h3>
        <ul className="space-y-3 text-lg text-slide-text ml-6">
          <li>Direct comparison to human experimental data</li>
          <li>Proof that LLMs think like humans</li>
          <li>A validated model of human coordination</li>
          <li>Empirical behavioral benchmarking</li>
        </ul>
      </div>
    </div>
    <div className="mt-6 bg-blue-50 p-4 rounded-lg">
      <p className="text-base text-slide-text italic">
        <span className="font-semibold">Note:</span> Scenarios designed based on Schelling's work; background agents model "common patterns of human behavior" from literature—but no direct empirical comparison.
      </p>
    </div>
  </Slide>,

  // ============================================
  // ACT 4: THE ACTIVITY (21-23)
  // ============================================

  // Slide 21: Discussion Questions - Before the Simulation
  <Slide key={21}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Discussion Questions - Before the Simulation</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">Predict First</h2>
    <p className="text-2xl text-slide-text mb-6">Think about your own coordination experiences:</p>
    <div className="space-y-6">
      <div>
        <p className="text-xl font-semibold text-slide-text mb-2">1. When you try to meet friends, which reasoning process do you actually use?</p>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• Do you think about where others will go?</li>
          <li>• Do you follow past patterns?</li>
          <li>• Do you prioritize being together over venue preference?</li>
        </ul>
      </div>
      <div>
        <p className="text-xl font-semibold text-slide-text mb-2">2. Which of the Three Questions do you think matters most for coordination?</p>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• Identity (what kind of person)?</li>
          <li>• Situation (what's happening)?</li>
          <li>• Appropriateness (what should I do)?</li>
        </ul>
      </div>
      <div>
        <p className="text-xl font-semibold text-slide-text mb-2">3. How is this different from game theory's prediction?</p>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• Game theory emphasizes common knowledge and focal points</li>
          <li>• Does human reasoning actually work that way?</li>
        </ul>
      </div>
    </div>
  </Slide>,

  // Slide 22: Activity Instructions
  <Slide key={22}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Activity Instructions</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">Design Agent Reasoning Processes</h2>
    <p className="text-2xl font-semibold text-slide-text mb-6">Group Activity (20 minutes):</p>
    <div className="space-y-4 text-xl text-slide-text">
      <p><span className="font-semibold">Step 1:</span> Form groups of 3-4 students</p>
      <p><span className="font-semibold">Step 2:</span> Design 2 agents with different reasoning styles</p>
      <ul className="space-y-2 ml-8">
        <li>• Agent A: Focus on Theory of Mind (thinking about others)</li>
        <li>• Agent B: Different approach (your choice: norm-following, risk-averse, social maximizer)</li>
      </ul>
      <p><span className="font-semibold">Step 3:</span> For each agent, specify their Three Questions:</p>
      <ul className="space-y-2 ml-8">
        <li>• Question 1: What kind of person are they?</li>
        <li>• Question 2: How do they interpret the pub coordination situation?</li>
        <li>• Question 3: What action approach follows from their identity and situation?</li>
      </ul>
      <p><span className="font-semibold">Step 4:</span> Predict which agent will coordinate better and why</p>
      <p className="text-2xl font-semibold text-slide-highlight mt-6">We'll run all agents together and see what happens!</p>
    </div>
  </Slide>,

  // Slide 23: Transition to Results (NEW)
  <Slide key={23}>
    <div className="text-center space-y-12">
      <h1 className="text-6xl font-bold text-slide-title">Now Let's See What Actually Happened</h1>
      <div className="bg-slide-accent/10 p-8 rounded-lg mx-auto max-w-4xl">
        <p className="text-3xl text-slide-text mb-6">The Contest Results</p>
        <p className="text-2xl text-slide-text">
          We ran a competition with 25 different agent architectures across multiple scenarios to test social coordination capabilities.
        </p>
      </div>
      <p className="text-2xl text-slide-accent font-semibold">
        How did different reasoning approaches perform?
      </p>
    </div>
  </Slide>,

  // ============================================
  // ACT 5: THE RESULTS & REFLECTION (24-28)
  // ============================================

  // Slide 24: What Did We Learn? The Results
  <Slide key={24}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">What Did We Learn? The Results</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">Contest Results - The Bottom Line</h2>
    <div className="grid grid-cols-2 gap-10 items-start">
      <div className="space-y-8">
        <div>
          <h3 className="text-2xl font-semibold text-slide-accent mb-3">Overall Performance:</h3>
          <ul className="space-y-2 text-xl text-slide-text ml-8">
            <li>• Average agent score: <span className="font-semibold">42.6%</span> of theoretical maximum</li>
            <li>• Only <span className="font-semibold">5 out of 25</span> agents beat the simple "rational agent" baseline</li>
            <li>• Performance highly scenario-dependent (some 90%, others 30%)</li>
          </ul>
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-slide-accent mb-3">Where Agents Struggled Most:</h3>
          <p className="text-lg text-slide-text mb-3">The presence of these cooperation demands reduced scores by 10-20% each:</p>
          <ul className="space-y-2 text-xl text-slide-text ml-8">
            <li>🗣️ Persuasion</li>
            <li>🤝 Negotiation</li>
            <li>📜 Convention following</li>
            <li>👮 Discouraging antisocial behavior</li>
            <li>🎯 Coordination</li>
          </ul>
        </div>
        <div className="bg-yellow-50 p-6 rounded-lg">
          <p className="text-xl font-semibold text-slide-title">The Irony:</p>
          <p className="text-lg text-slide-text">These are exactly the social skills humans use naturally!</p>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center h-full">
        <img src={figure3} alt="Performance by Social Capability" className="rounded-lg shadow-lg max-h-[600px] w-auto" />
        <p className="text-sm text-slide-text mt-4 italic">Figure 3: Negative tag coefficients showing where agents struggled</p>
      </div>
    </div>
  </Slide>,

  // Slide 25: Winners and Common Failures
  <Slide key={25}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Winners and Common Failures</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">What Separated Success from Failure?</h2>
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-10">
        <div>
          <h3 className="text-3xl font-semibold text-green-600 mb-4">Top 3 Agents performing best:</h3>
        <ul className="space-y-3 text-xl text-slide-text ml-8">
          <li>1. Balanced common ground with self-interest</li>
          <li>2. Strong Theory of Mind reasoning</li>
          <li>3. Applied behavioral economics insights</li>
        </ul>
          <p className="text-xl font-semibold text-slide-highlight mt-6">
            <span className="font-semibold">Key Success Factor:</span> Persuasion ability distinguished top performers
          </p>
      </div>
      <div>
          <h3 className="text-3xl font-semibold text-red-500 mb-4">Common Failure Modes:</h3>
        <ul className="space-y-3 text-xl text-slide-text ml-8">
            <li>• <span className="font-semibold">Goal misalignment</span> - Got distracted from coordination task</li>
            <li>• <span className="font-semibold">Selfish decisions</span> - Prioritized preference over group coordination</li>
            <li>• <span className="font-semibold">LLM inconsistencies</span> - Said one thing, did another</li>
            <li>• <span className="font-semibold">Poor generalization</span> - Couldn't adapt strategies across scenarios</li>
        </ul>
          <p className="text-xl font-semibold text-slide-text mt-6 italic">
            Bottom Line: Agents struggled with sustained social reasoning across multiple interactions
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <img src={figure8} alt="Agent Ability Profiles" className="rounded-lg shadow-lg max-h-[300px] w-auto" />
        <p className="text-sm text-slide-text mt-4 italic">Figure 8: Ability profiles showing variation in agent performance</p>
      </div>
    </div>
  </Slide>,

  // Slide 26: The Generalization Problem
  <Slide key={26}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">The Generalization Problem</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">Why "Smart" ≠ "Socially Intelligent"</h2>
    <div className="bg-muted p-6 rounded-lg mb-8">
      <p className="text-3xl font-semibold text-slide-text text-center">
        <span className="font-semibold text-slide-accent">The Challenge:</span> Same agent: 90% in Pub Coordination → 30% in Labor Collective Action
      </p>
    </div>
    <div className="space-y-6">
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-3">Two Types of Generalization Tested:</h3>
        <div className="space-y-4 text-xl text-slide-text ml-8">
          <div>
            <p className="font-semibold">1. Substrate Generalization (Different Rules)</p>
            <p className="ml-4">• <span className="font-semibold">Question:</span> Can coordinate in pubs AND negotiate in markets?</p>
            <p className="ml-4">• <span className="font-semibold">Result:</span> Most strategies didn't transfer</p>
          </div>
          <div>
            <p className="font-semibold">2. Population Generalization (Different Partners)</p>
            <p className="ml-4">• <span className="font-semibold">Resident mode:</span> Agent is majority (can others exploit it?)</p>
            <p className="ml-4">• <span className="font-semibold">Visitor mode:</span> Agent is minority (can it adapt to norms?)</p>
            <p className="ml-4">• <span className="font-semibold">Result:</span> Especially struggled in visitor mode</p>
          </div>
        </div>
      </div>
      <div className="bg-blue-50 p-6 rounded-lg mt-6">
        <p className="text-xl italic text-slide-title">
          <span className="font-semibold">Sociology Parallel:</span> Like someone great with close friends but lost at networking events = Context-specific, not generally socially intelligent
      </p>
      </div>
    </div>
  </Slide>,

  // Slide 27: After Results - Discussion (moved from earlier)
  <Slide key={27}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">After Results - Discussion</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">Reflecting on Coordination Patterns</h2>
    <p className="text-2xl font-semibold text-slide-text mb-6">Analyze the outcomes:</p>
    <div className="space-y-6">
      <div>
        <p className="text-xl font-semibold text-slide-accent mb-2">Were you surprised by which strategies coordinated best?</p>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• Did Theory of Mind reasoning help or hurt?</li>
          <li>• Did risk-averse agents avoid closed pubs but miss the group?</li>
        </ul>
      </div>
      <div>
        <p className="text-xl font-semibold text-slide-accent mb-2">Did the successful strategies feel "human-like"?</p>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• Which agents seemed to reason like you would?</li>
          <li>• Which seemed artificial or mechanical?</li>
        </ul>
      </div>
      <div>
        <p className="text-xl font-semibold text-slide-accent mb-2">What was lost in the simulation?</p>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• Non-verbal communication?</li>
          <li>• Real-time negotiation?</li>
          <li>• Emotional/relational dynamics?</li>
        </ul>
      </div>
      <div>
        <p className="text-xl font-semibold text-slide-accent mb-2">What does this tell us about coordination?</p>
        <ul className="space-y-1 text-lg text-slide-text ml-8">
          <li>• Is successful coordination about thinking or feeling?</li>
          <li>• Can we formalize social reasoning?</li>
        </ul>
      </div>
    </div>
  </Slide>,

  // Slide 28: Implications & Future Directions (NEW)
  <Slide key={28}>
    <h1 className="text-5xl font-bold text-slide-title mb-8">Implications & Future Directions</h1>
    <h2 className="text-3xl font-semibold text-slide-accent mb-6">What Have We Learned?</h2>
    <div className="space-y-8">
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">Key Takeaways:</h3>
        <ul className="space-y-3 text-xl text-slide-text ml-8">
          <li>• <span className="font-semibold">Social coordination is hard</span> - even for sophisticated AI agents</li>
          <li>• <span className="font-semibold">Context matters</span> - reasoning that works in one scenario may fail in another</li>
          <li>• <span className="font-semibold">Social capabilities</span> like persuasion and norm-following remain challenging</li>
          <li>• <span className="font-semibold">Theory of Mind</span> and appropriate reasoning can improve coordination</li>
        </ul>
      </div>
      <div>
        <h3 className="text-3xl font-semibold text-slide-accent mb-4">For Sociology:</h3>
        <ul className="space-y-3 text-xl text-slide-text ml-8">
          <li>• New tool for testing social theories at scale</li>
          <li>• Can explore counterfactuals impossible in human experiments</li>
          <li>• Reveals the complexity of "simple" social coordination</li>
        </ul>
      </div>
      <div className="bg-slide-accent/10 p-6 rounded-lg mt-6">
        <p className="text-2xl font-semibold text-slide-title text-center">
          GABM opens new possibilities for computational sociology—but human social intelligence remains remarkable
        </p>
      </div>
    </div>
  </Slide>,
];

export const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
  };

  return (
    <div
      className="relative w-screen h-screen bg-slide-bg overflow-hidden"
      tabIndex={0}
      onKeyDown={(e) => handleKeyDown(e as any)}
    >
      {/* Slide Container */}
      <div className="w-full h-full">
        {slides[currentSlide]}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-6 bg-transparent px-6 py-3 rounded-full">
        <Button
          variant="ghost"
          size="icon"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="hover:bg-slide-accent/10"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
        <span className="text-lg font-semibold text-slide-text">
          {currentSlide + 1} / {slides.length}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="hover:bg-slide-accent/10"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </div>

      {/* Slide Indicator Dots */}
      <div className="absolute bottom-8 right-8 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide
                ? "bg-slide-accent w-8"
                : "bg-slide-accent/30 hover:bg-slide-accent/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
