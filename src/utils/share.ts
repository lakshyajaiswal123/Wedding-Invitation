import { wedding } from '../config/wedding'

export function invitationUrl() {
  if (wedding.share.siteUrl) return wedding.share.siteUrl
  const { origin, pathname } = window.location
  return `${origin}${pathname}`
}

export function whatsappShareUrl() {
  const text = `${wedding.share.whatsappMessage} ${invitationUrl()}`
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}
