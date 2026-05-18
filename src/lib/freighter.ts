import FreighterApi from '@stellar/freighter-api'

export async function connectFreighter() {
  try {
    const publicKey = await FreighterApi.getPublicKey()
    return publicKey
  } catch (err) {
    console.warn('Freighter not available', err)
    return null
  }
}

export async function signXDR(xdr: string) {
  try {
    const signed = await FreighterApi.signTransaction(xdr)
    return signed
  } catch (err) {
    console.error('Freighter sign failed', err)
    throw err
  }
}
