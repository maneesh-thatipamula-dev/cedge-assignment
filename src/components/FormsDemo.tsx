import { useState, useRef } from "react";
import type { FormEvent } from "react";

const FormsDemo = () => {
  // CONTROLLED FORM
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [controlledSubmit, setControlledSubmit] = useState("");

  const handleControlledSubmit = (e: FormEvent) => {
    e.preventDefault();
    setControlledSubmit(`Name: ${name}, Email: ${email}`);
  };

  //  UNCONTROLLED FORM
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const [uncontrolledSubmit, setUncontrolledSubmit] = useState("");
  const [uncontrolledPreview, setUncontrolledPreview] = useState("");

  const handleUncontrolledSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nameValue = nameRef.current?.value || "";
    const emailValue = emailRef.current?.value || "";
    setUncontrolledSubmit(`Name: ${nameValue}, Email: ${emailValue}`);
  };

  const readUncontrolledValues = () => {
    const nameValue = nameRef.current?.value || "";
    const emailValue = emailRef.current?.value || "";
    setUncontrolledPreview(`Name: ${nameValue}, Email: ${emailValue}`);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
        <h2 className="text-3xl font-bold mb-3">
          Controlled vs Uncontrolled Forms
        </h2>
        <div className="space-y-2 text-sm">
          <p>
            <strong>CONTROLLED:</strong> React knows the value right now as you
            type
          </p>
          <p>
            <strong>UNCONTROLLED:</strong> React only knows when you click
            submit or read it manually
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div className="bg-white rounded-lg shadow-lg border-2 border-blue-500 p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <h3 className="text-xl font-bold text-blue-700">CONTROLLED FORM</h3>
          </div>

          <div className="mb-4 p-3 bg-blue-50 rounded-lg text-sm">
            <p className="font-semibold text-blue-900 mb-1">How it works:</p>
            <p className="text-blue-700">
              • Uses <code className="bg-blue-200 px-1 rounded">useState</code>
              <br />
              • React state has the value
              <br />• Updates as you type
            </p>
          </div>

          <form onSubmit={handleControlledSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Name:
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border-2 border-blue-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                placeholder="Type your name..."
              />
              <div className="mt-2 p-2 bg-green-50 rounded border border-green-300">
                <p className="text-xs font-semibold text-green-800">
                  ✓ React knows right now:
                </p>
                <p className="text-sm font-mono text-green-700">
                  "{name}" ({name.length} chars)
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email:
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border-2 border-blue-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
                placeholder="Type your email..."
              />
              <div className="mt-2 p-2 bg-green-50 rounded border border-green-300">
                <p className="text-xs font-semibold text-green-800">
                  ✓ React knows right now:
                </p>
                <p className="text-sm font-mono text-green-700">
                  "{email}" ({email.length} chars)
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit Controlled Form
            </button>
          </form>

          {controlledSubmit && (
            <div className="mt-4 p-4 bg-blue-100 rounded-lg border-2 border-blue-500">
              <p className="text-sm font-semibold text-blue-900 mb-1">
                Submitted:
              </p>
              <p className="text-sm text-blue-800">{controlledSubmit}</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-lg border-2 border-green-500 p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <h3 className="text-xl font-bold text-green-700">
              UNCONTROLLED FORM
            </h3>
          </div>

          <div className="mb-4 p-3 bg-green-50 rounded-lg text-sm">
            <p className="font-semibold text-green-900 mb-1">How it works:</p>
            <p className="text-green-700">
              • Uses <code className="bg-green-200 px-1 rounded">useRef</code>
              <br />
              • Value stays in the DOM
              <br />• React doesn't know until you ask
            </p>
          </div>

          <form onSubmit={handleUncontrolledSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Name:
              </label>
              <input
                type="text"
                ref={nameRef}
                defaultValue=""
                className="w-full px-4 py-2 border-2 border-green-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
                placeholder="Type your name..."
              />
              <div className="mt-2 p-2 bg-yellow-50 rounded border border-yellow-300">
                <p className="text-xs font-semibold text-yellow-800">
                  ⚠ React doesn't know yet
                </p>
                <p className="text-xs text-yellow-700">Value is in the DOM</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email:
              </label>
              <input
                type="email"
                ref={emailRef}
                defaultValue=""
                className="w-full px-4 py-2 border-2 border-green-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none"
                placeholder="Type your email..."
              />
              <div className="mt-2 p-2 bg-yellow-50 rounded border border-yellow-300">
                <p className="text-xs font-semibold text-yellow-800">
                  ⚠ React doesn't know yet
                </p>
                <p className="text-xs text-yellow-700">Value is in the DOM</p>
              </div>
            </div>

            <button
              type="button"
              onClick={readUncontrolledValues}
              className="w-full py-2 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition-colors text-sm"
            >
              Read Values (ask the DOM)
            </button>

            {uncontrolledPreview && (
              <div className="p-3 bg-yellow-100 rounded-lg border-2 border-yellow-400">
                <p className="text-xs font-semibold text-yellow-900 mb-1">
                  Just read:
                </p>
                <p className="text-sm text-yellow-800">{uncontrolledPreview}</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
            >
              Submit Uncontrolled Form
            </button>
          </form>

          {uncontrolledSubmit && (
            <div className="mt-4 p-4 bg-green-100 rounded-lg border-2 border-green-500">
              <p className="text-sm font-semibold text-green-900 mb-1">
                Submitted:
              </p>
              <p className="text-sm text-green-800">{uncontrolledSubmit}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FormsDemo;
