## Flow

- intro

replicated 6 years where he was a sr product manager. worked across eng/fde
platform eng and lead at aspiration 
hes worked on on prep kube deploymnets for many years

before starting humnalayer in 2024 with YC
he coined the term context engineering and has shaped how we view ai engineering today

super excited to introduce him today

he recently got acq by factory

dex, ill let zave start with some introductory questions
about what you have done in the past, your previous work at NASA and replicated

we can then hop into some cybersecurity questions that nathan had and finally, 
i have some juicy questions about how you are thinking about the frontier of AI that 
i wanted to deep dive into with you today

## questions

Since you recently joined a larger company, im curious as to how your workflow has changed with things 
like needing review, collaborating with multiple people and such 
how are you keeping the same pace as before with only 2 heads vs 25?
have you built any cool internal tools to speed things up for you? have you invested more heavily in CI?
can you touch on the major changes to your workflow?

- bots vs software factories

obviously bots were not built for software eng, rather for more general and non-technical
use cases. Zave has spent some time using them for such but i wanted to dive a bit into 
what a software factory is, how it differs from the bot approach and how you are going about
building software factories today.
I had everyone watch a few of your keynotes at ai engineer beforehand so we can assume that
people are familiar with the term.
Can you touch on things that u have seen that work. things that dont. and if your opinions have 
changed since the talk last month at all

- orchestrator method

more recently i have been using the Star approach more and more. 

<explain for those who dont know>

Im curious as to how you leverage the orchestration abilities with this in factory with the new 
workstream feature. 
Are you spinning up 'mini loops' that verify themselves for greenfield work?
I find myself using main thread for two things:
    1. orch of subagents and task management
    2. show me (visually) what decisions are being made and what options are available
would love to see a little demo if you have something you can show us on factory

- how are you thinking about constraining the model?

with some of my more recent work with PL, i have found myself in 'never done before' land with a lot of things
we are doing all sorts of crazy stuff at baml like forking cranelift, building a new runtime from 0->1 and such
from your podcast i gathered that you mostly use the skills for simpler things like prose that u want the model 
to be good at. 
For me, i have tried more to modify myself than the model under the assumption that it is much smarter
than myself and i need to get better to learn how to use it to its full abilities
My question is how do you decide when to constrain it for certain things vs when to modify your own behavior?
perhaps we can touch on some examples of how to get the most out of these models without driving yourself crazy.

- context switching

the human brain was not built for this. we find ourselves doing this quite often now-a-days. what advise would
you have for some of the students here who might just be getting started with AI to think about how much 
parallel work is too much and common pitfalls with doing such things.

- Let’s make some assumptions :

    Context windows are fixed, continual learning is a goal we have moved toward a bit
    
    This means models are able to set up self verification loops since they now are able to tell what good looks like

    How does harness engineering change and what are we building in this future? Is it just infra for validation? Is the PR dead? 

    Walk us through your hot take on future of coding agents as we see massive improvements with these everyday
