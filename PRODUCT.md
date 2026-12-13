# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Next.js static export (`output: 'export'`), served by nginx-unprivileged in a container.

## Users
Inferred from repo evidence (not interviewed): engineers, hiring managers and peers evaluating Hummingbird Labs as a platform engineering portfolio. They skim for proof of production habits.

## Product Purpose
Public site and portfolio for Hummingbird Labs, a single-maintainer, self-hosted platform engineering lab: a homelab operated with production habits. Success: a visitor understands the lab in seconds and can inspect its architecture.

## Positioning
A real homelab with infrastructure as code, GitOps, observability and secure networking, documented in public, including a live architecture diagram.

## Capabilities and Constraints
Two routes: home and /architecture (embeds the self-contained diagram in a same-origin iframe, so X-Frame-Options stays SAMEORIGIN). /healthz must keep working. Static export, no runtime server. No internal hostnames, IPs or topology in public copy. No invented claims or metrics.

## Brand Commitments
Name "Hummingbird Labs". Origami hummingbird logo (public/logo.png, icon.png). Pillars: infrastructure as code, GitOps delivery, observability, secure by default.

## Evidence on Hand
public/homelab-architecture.html (diagram); GitHub org github.com/hummingbird-labs-dev. No testimonials, metrics or screenshots; do not fabricate.

## Product Principles
- Show the real system, never claim it.
- Understandable and recoverable beats clever.
- Public docs are part of the work.
- Secure by default; nothing internal in public copy.
