export interface Quote {
  _id: string
  text: string
  author: { _id: string; name: string; initial: string; color: string }
  trip: { _id: string; title: string; location: string }
  createdAt: string
}
