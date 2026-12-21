// Keep the original stored values for existing listeners.
export const voiceMenu = (id: string) =>
  `<label class="voice-menu" title="Narration for the film and all lessons">
<select id="${id}" data-narration aria-label="Choose narration" aria-description="Applies to the film and all lessons on this device">
<option value="studio">Calm female</option><option value="male">Calm male</option><option value="device">System voice</option><option value="silent">Captions only</option>
</select></label>`
