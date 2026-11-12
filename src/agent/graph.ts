import { Annotation, StateGraph, START, END } from "@langchain/langgraph";
import type { ChatTurn } from "../llm/tutor.js";

// 1) State: graf bo'ylab yuradigan ma'lumot
const State = Annotation.Root({
    sessionId: Annotation<string>(),
    history: Annotation<ChatTurn[]>(),
    topic: Annotation<string | null>(),
    level: Annotation<string | null>(),
    struggling: Annotation<boolean>(),
    reply: Annotation<string>(),
    userText: Annotation<string>(),
    verdict: Annotation<string>(),
    signals: Annotation<string[]>(),
    lang: Annotation<string>(),
    notes: Annotation<string>(),
    afterCoach: Annotation<boolean>(),
});
export type AgentState = typeof State.State;

// 2) Graf tuzilishi (node'larni keyingi qadamda yozamiz)
export function buildGraph(deps: {
    loadContext: (s: AgentState) => Promise<Partial<AgentState>>;
    detect: (s: AgentState) => Promise<Partial<AgentState>>;
    retrieve: (s: AgentState) => Promise<Partial<AgentState>>;
    tutor: (s: AgentState) => Promise<Partial<AgentState>>;
    coach: (s: AgentState) => Promise<Partial<AgentState>>;
    persist: (s: AgentState) => Promise<Partial<AgentState>>;
}) {
    return new StateGraph(State)
        .addNode("loadContext", deps.loadContext)
        .addNode("detect", deps.detect)
        .addNode("retrieve", deps.retrieve)
        .addNode("tutor", deps.tutor)
        .addNode("coach", deps.coach)
        .addNode("persist", deps.persist)
        .addEdge(START, "loadContext")
        .addEdge("loadContext", "detect")
        .addConditionalEdges("detect", (s: AgentState) => (s.struggling ? "retrieve" : "tutor"))
        .addEdge("retrieve", "coach")
        .addEdge("tutor", "persist")
        .addEdge("coach", "persist")
        .addEdge("persist", END)
        .compile();
}