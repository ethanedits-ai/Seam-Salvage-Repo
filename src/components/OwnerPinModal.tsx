import React, { useState } from 'react';
import { KeyRound, Lock, RotateCcw, ShieldCheck, X } from 'lucide-react';

interface OwnerPinCreateModalProps {
  mode: 'create';
  targetLabel: string;
  onCreatePin: (newPin: string) => void;
  onClose: () => void;
}

interface OwnerPinUnlockModalProps {
  mode: 'unlock';
  expectedPin: string;
  targetLabel: string;
  onUnlockSuccess: () => void;
  onClose: () => void;
}

interface OwnerPinManageModalProps {
  mode: 'manage';
  expectedPin: string;
  onChangePin: (nextPin: string) => void;
  onResetPin: () => void;
  onClose: () => void;
}

type OwnerPinModalProps =
  | OwnerPinCreateModalProps
  | OwnerPinUnlockModalProps
  | OwnerPinManageModalProps;

export const OwnerPinModal: React.FC<OwnerPinModalProps> = (props) => {
  const [pinInput, setPinInput] = useState('');
  const [currentPinInput, setCurrentPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (props.mode !== 'create') return;

    const cleanPin = newPinInput.trim();
    if (cleanPin.length < 4 || cleanPin.length > 16) {
      setErrorMsg('PIN must be between 4 and 16 characters.');
      return;
    }

    if (cleanPin !== confirmPinInput.trim()) {
      setErrorMsg('PIN and confirmation do not match.');
      return;
    }

    setErrorMsg('');
    props.onCreatePin(cleanPin);
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (props.mode !== 'unlock') return;

    if (pinInput.trim() === props.expectedPin) {
      setErrorMsg('');
      props.onUnlockSuccess();
    } else {
      setErrorMsg('Incorrect PIN passcode. Access denied.');
      setPinInput('');
    }
  };

  const handleChangeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (props.mode !== 'manage') return;

    if (currentPinInput.trim() !== props.expectedPin) {
      setErrorMsg('Current PIN does not match.');
      return;
    }

    const nextClean = newPinInput.trim();
    if (nextClean.length < 4 || nextClean.length > 16) {
      setErrorMsg('New PIN must be between 4 and 16 characters.');
      return;
    }

    if (nextClean !== confirmPinInput.trim()) {
      setErrorMsg('New PIN and confirmation do not match.');
      return;
    }

    setErrorMsg('');
    props.onChangePin(nextClean);
  };

  const titleText =
    props.mode === 'create'
      ? 'Create Owner PIN'
      : props.mode === 'unlock'
        ? `Unlock ${props.targetLabel}`
        : 'Change / Reset PIN';

  const kickerText =
    props.mode === 'create'
      ? 'First-Time Workshop Setup'
      : props.mode === 'unlock'
        ? 'Owner Verification'
        : 'Workshop Security';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05070b]/85 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-pin-modal-title"
    >
      <div className="forum-panel w-full max-w-sm p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#2b3852]">
          <div className="flex items-center gap-2">
            {props.mode === 'unlock' ? (
              <Lock className="w-4 h-4 text-[#b8ff3c] shrink-0" />
            ) : (
              <KeyRound className="w-4 h-4 text-[#38bdf8] shrink-0" />
            )}
            <div>
              <p className="font-mono-retro text-[11px] uppercase tracking-wider text-[#38bdf8] font-bold">
                {kickerText}
              </p>
              <h2
                id="owner-pin-modal-title"
                className="font-display text-lg font-bold text-[#f1f5f9] mt-0.5"
              >
                {titleText}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={props.onClose}
            aria-label="Close PIN prompt"
            className="w-8 h-8 rounded border border-[#354769] bg-[#161f30] text-[#eef2f9] flex items-center justify-center hover:bg-[#1f2b42] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {props.mode === 'create' && (
          <form onSubmit={handleCreateSubmit} className="mt-4 space-y-3.5">
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              No owner PIN is set yet. Create and confirm your workshop PIN to protect{' '}
              <span className="font-bold text-[#b8ff3c]">Seller Mode</span> and{' '}
              <span className="font-bold text-[#38bdf8]">Seller Links</span>, then proceed to{' '}
              <span className="font-bold text-[#f1f5f9]">{props.targetLabel}</span>.
            </p>

            <div>
              <label
                htmlFor="create-pin-input"
                className="block text-xs font-bold text-[#e2e8f0] mb-1"
              >
                New Owner PIN (4–16 characters)
              </label>
              <input
                id="create-pin-input"
                type="password"
                inputMode="numeric"
                autoFocus
                required
                value={newPinInput}
                onChange={(e) => {
                  setNewPinInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Choose a PIN..."
                className="w-full px-3 py-2 text-base font-mono-retro tracking-widest rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#b8ff3c]"
              />
            </div>

            <div>
              <label
                htmlFor="create-pin-confirm-input"
                className="block text-xs font-bold text-[#e2e8f0] mb-1"
              >
                Confirm Owner PIN
              </label>
              <input
                id="create-pin-confirm-input"
                type="password"
                inputMode="numeric"
                required
                value={confirmPinInput}
                onChange={(e) => {
                  setConfirmPinInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Re-enter PIN..."
                className="w-full px-3 py-2 text-base font-mono-retro tracking-widest rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#b8ff3c]"
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-semibold text-[#fda4af] bg-[#2b121e] border border-[#be123c] rounded px-2.5 py-1.5"
              >
                {errorMsg}
              </p>
            )}

            <div className="pt-1 flex items-center gap-2">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded text-xs font-bold bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Save PIN &amp; Unlock</span>
              </button>
              <button
                type="button"
                onClick={props.onClose}
                className="px-3.5 py-2.5 rounded text-xs font-bold bg-[#161f30] border border-[#354769] text-[#e2e8f0] hover:bg-[#1f2b42] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {props.mode === 'unlock' && (
          <form onSubmit={handleUnlockSubmit} className="mt-4 space-y-3.5">
            <p className="text-xs text-[#cbd5e1] leading-relaxed">
              Enter your saved workshop PIN passcode to access{' '}
              <span className="font-bold text-[#b8ff3c]">{props.targetLabel}</span>.
            </p>

            <div>
              <label
                htmlFor="owner-pin-unlock-input"
                className="block text-xs font-bold text-[#e2e8f0] mb-1"
              >
                Owner PIN Passcode
              </label>
              <input
                id="owner-pin-unlock-input"
                type="password"
                inputMode="numeric"
                autoFocus
                required
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Enter PIN..."
                className="w-full px-3 py-2 text-base font-mono-retro tracking-widest rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#b8ff3c]"
              />
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-semibold text-[#fda4af] bg-[#2b121e] border border-[#be123c] rounded px-2.5 py-1.5"
              >
                {errorMsg}
              </p>
            )}

            <div className="pt-1 flex items-center gap-2">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded text-xs font-bold bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Unlock</span>
              </button>
              <button
                type="button"
                onClick={props.onClose}
                className="px-3.5 py-2.5 rounded text-xs font-bold bg-[#161f30] border border-[#354769] text-[#e2e8f0] hover:bg-[#1f2b42] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {props.mode === 'manage' && (
          <div className="mt-4 space-y-4">
            <form onSubmit={handleChangeSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="current-pin-input"
                  className="block text-xs font-bold text-[#e2e8f0] mb-1"
                >
                  Current PIN
                </label>
                <input
                  id="current-pin-input"
                  type="password"
                  inputMode="numeric"
                  autoFocus
                  required
                  value={currentPinInput}
                  onChange={(e) => {
                    setCurrentPinInput(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="w-full px-3 py-2 text-base font-mono-retro rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
                />
              </div>

              <div>
                <label
                  htmlFor="new-pin-input"
                  className="block text-xs font-bold text-[#e2e8f0] mb-1"
                >
                  New PIN (4–16 characters)
                </label>
                <input
                  id="new-pin-input"
                  type="password"
                  inputMode="numeric"
                  required
                  value={newPinInput}
                  onChange={(e) => {
                    setNewPinInput(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="w-full px-3 py-2 text-base font-mono-retro rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
                />
              </div>

              <div>
                <label
                  htmlFor="confirm-pin-input"
                  className="block text-xs font-bold text-[#e2e8f0] mb-1"
                >
                  Confirm New PIN
                </label>
                <input
                  id="confirm-pin-input"
                  type="password"
                  inputMode="numeric"
                  required
                  value={confirmPinInput}
                  onChange={(e) => {
                    setConfirmPinInput(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="w-full px-3 py-2 text-base font-mono-retro rounded border border-[#354769] bg-[#0c111b] text-[#f1f5f9] focus:outline-none focus:ring-2 focus:ring-[#38bdf8]"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-[#fda4af] bg-[#2b121e] border border-[#be123c] rounded px-2.5 py-1.5"
                >
                  {errorMsg}
                </p>
              )}

              <div className="pt-1 flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded text-xs font-bold bg-[#b8ff3c] text-[#090c12] hover:bg-[#a3e635] cursor-pointer"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Update PIN</span>
                </button>
                <button
                  type="button"
                  onClick={props.onClose}
                  className="px-3.5 py-2.5 rounded text-xs font-bold bg-[#161f30] border border-[#354769] text-[#e2e8f0] hover:bg-[#1f2b42] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>

            {/* Reset PIN Section */}
            <div className="pt-3 border-t border-[#2b3852]">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded text-xs font-bold bg-[#281224] text-[#ff70a6] border border-[#be123c] hover:bg-[#381832] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Saved PIN</span>
                </button>
              ) : (
                <div className="bg-[#281224] border border-[#be123c] rounded p-2.5 space-y-2">
                  <p className="text-[11px] text-[#fda4af]">
                    Clearing the PIN locks Seller Mode and opens &ldquo;Create Owner PIN&rdquo; on the next unlock.
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={props.onResetPin}
                      className="flex-1 py-1.5 px-2.5 rounded text-xs font-bold bg-[#e11d48] text-white cursor-pointer"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="py-1.5 px-2.5 rounded text-xs font-bold bg-[#161f30] text-[#e2e8f0] border border-[#354769] cursor-pointer"
                    >
                      Keep PIN
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
