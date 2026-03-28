# OmniLayer - AI Phone Agent

## Current State
New project. No existing files beyond scaffold.

## Requested Changes (Diff)

### Add
- Full landing page website for OmniLayer SaaS product
- Minimalist OmniLayer logo (generated)
- Hero section with animated visual and CTA
- Problem section with ranked table of smartphone problems
- How It Works section (4-step: Eyes, Brain, Hands, Feedback Loop)
- Demo section with Coming Soon video placeholder
- Market Opportunity section (TAM/SAM/SOM, 5 trends)
- Pricing section with 3 tiers: Omni Lite (Free), Omni Pro ($9.99/mo), Omni Enterprise ($29.99/mo)
- Why OmniLayer section (competitive comparison table)
- Guarantee section (10-Hour guarantee)
- Roadmap section (3-phase timeline)
- Early Access waitlist form (email capture, stored in backend)
- Footer with links and newsletter
- Stripe integration for Pro and Enterprise tiers
- Motoko backend for waitlist email storage

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: Motoko canister to store waitlist emails and expose addToWaitlist / getWaitlist query
2. Stripe: Integrate stripe component for Pro ($9.99/mo) and Enterprise ($29.99/mo) checkout
3. Frontend sections (in order):
   - Navbar with logo + CTA
   - Hero: headline, sub-headline, animated glowing overlay/phone mockup, Early Access CTA
   - Problem: intro copy + ranked table of top 10 smartphone problems
   - How It Works: 4-step cards (Eyes, Brain, Hands, Feedback)
   - Demo: cinematic Coming Soon placeholder with play button UI
   - Market Opportunity: TAM/SAM/SOM stats + 5 trends
   - Pricing: 3-tier cards, Stripe checkout for paid tiers, free tier signup
   - Why OmniLayer: comparison table vs Siri/Google Assistant/Rabbit R1
   - Guarantee: 10-Hour guarantee callout
   - Roadmap: 3-phase horizontal timeline
   - Waitlist: email capture form with backend integration
   - Footer
4. Design: dark matte black background, electric blue/violet accent, geometric sans-serif, minimal whitespace-heavy layout
