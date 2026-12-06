export type NodeType = 'species' | 'name' | 'language' | 'region' | 'source'

export interface Selection {
  type: NodeType
  id: string
}

export interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
}
