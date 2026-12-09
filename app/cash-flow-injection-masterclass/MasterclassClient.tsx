'use client';

import { useEffect } from 'react';

export default function MasterclassClient({ html }: { html: string }) {
  useEffect(() => {
    const form = document.getElementById('masterclass-registration-form') as HTMLFormElement;
    if (!form) return;

    const registrationCard = form.closest('.registration-card');
    if (!registrationCard) return;

    let submitting = false;

    function showState(state: string, data: any) {
      const cardInner = registrationCard;
      if (!cardInner) return;

      let html = '';

      if (state === 'has_access') {
        // User already has verified Experience access - direct to community
        html = '<div style="text-align:center; padding:60px 40px;">' +
          '<div style="font-size:3rem; margin-bottom:20px;">&#10003;</div>' +
          '<h3 style="font-size:1.5rem; color:var(--green); margin:0 0 10px 0;">Welcome Back, Official Cash Flow Visionary!</h3>' +
          '<h4 style="font-size:1.2rem; color:var(--green-deep); margin:0 0 30px 0; font-weight:600;">Cash Flow Injection Strategy Masterclass</h4>' +
          '<p style="font-size:1.1rem; margin:0 0 5px 0; color:#666;">24/7 On-Demand Access</p>' +
          '<p style="font-size:1.1rem; margin:0 0 40px 0; color:#666;">Inside the NLC Community Classroom</p>' +
          '<p style="font-size:1rem; line-height:1.6; color:#333; max-width:500px; margin:0 auto 30px;">Your Laying The Foundation For Success Experience Is Already Active. Access The On-Demand Masterclass Inside Your Community Classroom.</p>' +
          '<a href="https://www.skool.com/network-leveraging-cash-flow-4401" target="_blank" rel="noopener noreferrer" class="btn" style="display:inline-block; text-decoration:none; min-width:280px;">Access The Masterclass</a>' +
          '</div>';
      } else if (state === 'lead_captured') {
        // New lead captured - direct to Experience purchase
        html = '<div style="text-align:center; padding:60px 40px;">' +
          '<div style="font-size:3rem; margin-bottom:20px;">&#10003;</div>' +
          '<h3 style="font-size:1.5rem; color:var(--green); margin:0 0 20px 0;">One More Step To Access The Masterclass</h3>' +
          '<p style="font-size:1.1rem; line-height:1.6; color:#333; max-width:520px; margin:0 auto 30px;">The On-Demand Masterclass Is Included With The Laying The Foundation For Success Experience.</p>' +
          '<div style="background:#f8f9fa; border-radius:8px; padding:30px; max-width:500px; margin:0 auto 30px;">' +
          '<h4 style="font-size:1.3rem; color:var(--green); margin:0 0 15px 0;">Laying The Foundation For Success Experience 2026 - 2027</h4>' +
          '<p style="font-size:2rem; font-weight:700; color:var(--green-deep); margin:0 0 5px 0;">$97 One-Time</p>' +
          '<p style="font-size:0.95rem; color:#666; margin:0 0 20px 0;">Includes:</p>' +
          '<ul style="text-align:left; margin:0; padding:0 0 0 20px; list-style:disc; color:#333;">' +
          '<li style="margin-bottom:8px;">The On-Demand Cash Flow Injection Strategy Masterclass</li>' +
          '<li style="margin-bottom:8px;">Official Cash Flow Visionary Status</li>' +
          '<li style="margin-bottom:8px;">Foundation Experience Classroom Access</li>' +
          '<li>Guided Onboarding, Walkthroughs And Workshops</li>' +
          '</ul>' +
          '</div>' +
          '<a href="https://www.skool.com/network-leveraging-cash-flow-4401" target="_blank" rel="noopener noreferrer" class="btn" style="display:inline-block; text-decoration:none; margin-bottom:30px; min-width:280px;">Continue To The Experience</a>' +
          '<div style="font-size:0.9rem; line-height:1.6; color:#666; max-width:540px; margin:0 auto;">' +
          '<p style="margin:0 0 10px 0;">Join Or Sign In To The NLC Community And Purchase The $97 Experience Inside SKOOL.</p>' +
          '<p style="margin:0;">Your On-Demand Masterclass Access Will Be Available Immediately After Purchase.</p>' +
          '</div>' +
          '</div>';
      } else if (state === 'error') {
        html = '<div style="text-align:center; padding:60px 40px;">' +
          '<div style="font-size:3rem; margin-bottom:20px; color:#d9534f;">&#9888;</div>' +
          '<h3 style="font-size:1.5rem; color:#d9534f; margin:0 0 20px 0;">We Couldn&apos;t Complete That Step Yet.</h3>' +
          '<p style="font-size:1rem; line-height:1.6; color:#333; max-width:500px; margin:0 auto 30px;">Please Review Your Information And Try Again.</p>' +
          '<button onclick="location.reload()" class="btn" style="cursor:pointer;">Try Again</button>' +
          '</div>';
      }

      cardInner.innerHTML = html;
    }

    const handleSubmit = async (e: Event) => {
      e.preventDefault();
      
      if (submitting) return;
      submitting = true;

      const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
      const originalText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing...';
      }

      const formData = {
        firstName: (form.querySelector('#firstName') as HTMLInputElement).value.trim(),
        lastName: (form.querySelector('#lastName') as HTMLInputElement).value.trim(),
        email: (form.querySelector('#email') as HTMLInputElement).value.trim(),
        phone: (form.querySelector('#phone') as HTMLInputElement).value.trim() || undefined,
        source: 'Masterclass On-Demand Page',
        sourcePage: window.location.href
      };

      try {
        // Use lead capture API (not webinar registration) for on-demand flow
        const response = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || data.message || 'Registration failed');
        }

        // Check if user already has Foundation Experience access
        if (data.lead?.foundationExperiencePurchased || data.lead?.officialCashFlowVisionary) {
          showState('has_access', data);
        } else {
          // New lead or existing lead without access - route to Experience purchase
          showState('lead_captured', data);
        }
        
      } catch (error) {
        console.error('Registration error:', error);
        showState('error', { message: (error as Error).message });
      } finally {
        submitting = false;
        if (submitBtn && form.querySelector('button[type="submit"]')) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    };

    form.addEventListener('submit', handleSubmit);

    return () => {
      form.removeEventListener('submit', handleSubmit);
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
