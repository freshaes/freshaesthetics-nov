import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";

export function CTAForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-16 bg-zinc-900">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl mb-8 text-white">
            Ready to stand out?
          </h2>
          <p className="text-xl md:text-2xl text-slate-300">
            Let's talk about what your customers are actually missing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-200">
                Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-slate-500"
                placeholder="Your name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-200">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-slate-500"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="company" className="text-slate-200">
              Company
            </Label>
            <Input
              id="company"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="bg-zinc-800 border-zinc-700 text-white placeholder:text-slate-500"
              placeholder="Your company name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-slate-200">
              Tell us about your project
            </Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              rows={6}
              className="bg-zinc-800 border-zinc-700 text-white placeholder:text-slate-500 resize-none"
              placeholder="What makes you different? What are your goals?"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full md:w-auto text-lg px-12 py-6 bg-white text-zinc-900 hover:bg-slate-100 rounded-none"
          >
            Start the Conversation
          </Button>
        </form>

        {/* Footer */}
        <div className="mt-24 pt-12 border-t border-zinc-800 text-center text-slate-500 text-sm">
          <p>© 2025 Fresh Aesthetics. Digital Strategy & Production.</p>
        </div>
      </div>
    </section>
  );
}