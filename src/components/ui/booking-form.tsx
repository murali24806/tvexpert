import { FormEvent, useState } from 'react'
import { ArrowRight, CheckCircle2, LocateFixed, Wrench, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export type BookingFormProps = {
  phone: string
  selectedService?: string
  onClose?: () => void
  className?: string
  idPrefix?: string
}

export function BookingForm({
  phone,
  selectedService,
  onClose,
  className,
  idPrefix = 'booking',
}: BookingFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [liveCoords, setLiveCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [locating, setLocating] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)

  function captureLiveLocation() {
    if (!navigator.geolocation) {
      setLocationError('Live GPS is not supported by this browser. Please enter your address above.')
      return
    }
    setLocating(true)
    setLocationError(null)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLiveCoords({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        })
        setLocating(false)
      },
      (err) => {
        setLocating(false)
        setLocationError(
          err.code === err.PERMISSION_DENIED
            ? 'Location permission was denied. Allow access or enter your address above.'
            : 'Could not detect GPS location right now. Please enter your address above.',
        )
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    )
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const typedLocation = String(data.get('location') ?? '').trim()
    const liveMapLink = liveCoords ? `https://maps.google.com/?q=${liveCoords.lat},${liveCoords.lng}` : null
    const text = [
      'Hello TV Experts, I need TV repair/service.',
      '',
      ...(selectedService ? [`Service: ${selectedService}`] : []),
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `TV brand: ${data.get('brand')}`,
      `TV model: ${data.get('model') || 'Not provided'}`,
      `Problem: ${data.get('problem')}`,
      `Address / Location: ${typedLocation || 'Shared via live GPS'}`,
      ...(liveMapLink ? [`Live Location (Navigation): ${liveMapLink}`] : []),
    ].join('\n')
    setSubmitted(true)
    window.open(`https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }

  const locationInputId = `${idPrefix}-location`

  return (
    <form
      onSubmit={submitForm}
      className={cn(
        'relative min-w-0 rounded-3xl border border-white/60 bg-[#fffdf8] p-5 text-[#142b2b] shadow-[0_30px_80px_rgba(91,24,15,.28)] sm:rounded-[2rem] sm:p-8 md:p-9',
        className,
      )}
    >
      <div className="mb-7 flex items-center justify-between gap-3 border-b border-[#e6e8e1] pb-5">
        <div>
          <p className="font-display text-lg font-extrabold">Tell us about your TV</p>
          <p className="mt-1 text-xs text-[#7a8683]">Usually takes less than a minute</p>
          {selectedService && (
            <span className="mt-2 inline-flex items-center rounded-full bg-[#eef5ee] px-2.5 py-1 text-[11px] font-bold text-[#184f34]">
              Service: {selectedService}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="grid size-11 place-items-center rounded-2xl bg-[#e9f2b9] text-[#2c4a36]">
            <Wrench className="size-5" aria-hidden="true" />
          </span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking form"
              className="grid size-10 place-items-center rounded-full border border-[#dce2dc] bg-white text-[#142b2b] transition hover:border-[#123332] hover:bg-[#f2f5f2]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field-label">
          Your name
          <input required name="name" className="field" placeholder="Full name" />
        </label>
        <label className="field-label">
          Phone number
          <input required name="phone" type="tel" className="field" placeholder="+91" />
        </label>
        <label className="field-label">
          TV brand
          <input required name="brand" className="field" placeholder="e.g. Samsung" />
        </label>
        <label className="field-label">
          TV model <span className="font-normal text-[#89918e]">(optional)</span>
          <input name="model" className="field" placeholder="Model number" />
        </label>
        <label className="field-label sm:col-span-2">
          Problem / issue
          <textarea
            required
            name="problem"
            className="field min-h-28 resize-none"
            placeholder="Tell us what is happening with your TV"
          />
        </label>
        <div className="sm:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor={locationInputId} className="field-label">
              Your location / address
            </label>
            <button
              type="button"
              onClick={captureLiveLocation}
              disabled={locating}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#cfd9d3] bg-[#f4f8f5] px-3 py-1 text-[11px] font-bold normal-case tracking-normal text-[#123332] transition hover:border-[#123332] hover:bg-[#e7f1ea] disabled:opacity-60"
            >
              <LocateFixed
                className={`size-3.5 text-[#ff5c3e] ${locating ? 'animate-pulse' : ''}`}
                aria-hidden="true"
              />
              {locating ? 'Detecting GPS...' : liveCoords ? 'Update live location' : 'Capture live location'}
            </button>
          </div>
          <input
            id={locationInputId}
            required={!liveCoords}
            name="location"
            className="field"
            placeholder="House / flat no., area, landmark or pin code"
          />
          {liveCoords && (
            <div className="mt-2 flex flex-col gap-2 rounded-xl border border-[#cde0d1] bg-[#eef7f0] px-3 py-2 text-xs text-[#19472c] sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="size-4 shrink-0 text-[#1d6f42]" aria-hidden="true" />
                Live GPS captured ({liveCoords.lat}, {liveCoords.lng}) — included in message
              </span>
              <div className="flex items-center gap-3 font-bold">
                <a
                  href={`https://maps.google.com/?q=${liveCoords.lat},${liveCoords.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#123332] underline hover:text-[#ff5c3e]"
                >
                  Preview pin
                </a>
                <button
                  type="button"
                  onClick={() => setLiveCoords(null)}
                  className="text-[#7b3a2e] hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>
          )}
          {locationError && <p className="mt-2 text-xs font-medium text-[#c0392b]">{locationError}</p>}
        </div>
      </div>

      <button className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#123332] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#1c4c49]">
        {submitted ? 'Continue on WhatsApp' : 'Request service'} <ArrowRight className="size-4" aria-hidden="true" />
      </button>
      <p className="mt-4 text-center text-xs text-[#7a8683]">Submitting opens WhatsApp with your service details.</p>
    </form>
  )
}
