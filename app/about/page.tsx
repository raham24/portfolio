"use client";
import React from "react";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import Particles from "../components/particles";
import { Chatbot } from "../components/chatbot";
import { GitHubContributions } from "../components/github-contributions";

export default function About() {
	return (
		<div className="bg-gradient-to-tl from-zinc-900/0 via-zinc-900 to-zinc-900/0">
			<Navigation />
			<Particles
				className="absolute inset-0 -z-10"
				quantity={50}
			/>
			<div className="container min-h-screen px-4 mx-auto py-32">
				<div className="max-w-4xl mx-auto space-y-8">
					{/* Header Section */}
					<div className="text-center space-y-4 animate-fade-in-fast" style={{ animationDelay: "0s", animationFillMode: "both" }}>
						<h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl font-display">
							About Me
						</h1>
						<div className="w-24 h-px mx-auto bg-gradient-to-r from-zinc-500/0 via-zinc-500 to-zinc-500/0" />
					<p className="text-zinc-400">Research engineer working across GPU and HPC performance engineering, applied machine learning, security, and full-stack software.</p>
					</div>

					{/* Bio Section */}
					<div className="animate-fade-in-fast" style={{ animationDelay: "0.1s", animationFillMode: "both" }}>
						<Card>
							<div className="p-8 md:p-12">
								<h2 className="text-2xl font-semibold text-zinc-100 mb-4 font-display">
									Who I Am
								</h2>
								<div className="space-y-4 text-zinc-400 leading-relaxed">
									<p>
										I'm a research engineer with a BS in Computer Science and Cybersecurity and an MS in Computer Science from Hofstra University. I work across GPU and HPC performance engineering, applied machine learning, security, and full-stack and embedded software, drawn to the places where low-level thinking meets real-world impact.
									</p>
									<p>
										During my time as a student at Hofstra, I founded Hofstra C.O.D.E. and served as its first president, chaired the university's ACM chapter, and competed in competitions like capture-the-flag and hackathons.
									</p>
								</div>
							</div>
						</Card>
					</div>

					{/* Work Experience */}
					<div className="animate-fade-in-fast" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
						<Card>
							<div className="p-8 md:p-12">
								<h2 className="text-2xl font-semibold text-zinc-100 mb-6 font-display">
									Work Experience
								</h2>
								<div className="space-y-6">
									<div className="relative pl-8 border-l-2 border-zinc-800">
										<div className="absolute w-3 h-3 bg-zinc-600 rounded-full -left-[7px] top-1"></div>
										<div className="text-sm text-zinc-500 mb-1">June 2026 - Present</div>
										<div className="text-zinc-300 font-medium">Research Engineer, Project Data Scientist</div>
										<div className="text-zinc-400 text-sm mt-1">
											Department of Engineering, Hofstra University. NSF- and NIH-funded research on AI for medical device reliability, advised by Dr. Marco Romanelli.
										</div>
									</div>

									<div className="relative pl-8 border-l-2 border-zinc-800">
										<div className="absolute w-3 h-3 bg-zinc-700 rounded-full -left-[7px] top-1"></div>
										<div className="text-sm text-zinc-500 mb-1">May 2025 - May 2026</div>
										<div className="text-zinc-300 font-medium">Graduate Researcher, ZKP Hardware Acceleration</div>
										<div className="text-zinc-400 text-sm mt-1">
											Master's thesis on CUDA MSM acceleration for zero-knowledge proofs, reaching a 17.9x end-to-end speedup on 8x NVIDIA A100
										</div>
									</div>

									<div className="relative pl-8 border-l-2 border-zinc-800">
										<div className="absolute w-3 h-3 bg-zinc-700 rounded-full -left-[7px] top-1"></div>
										<div className="text-sm text-zinc-500 mb-1">January 2025 - May 2026</div>
										<div className="text-zinc-300 font-medium">Computer Science Tutor</div>
										<div className="text-zinc-400 text-sm mt-1">
											Tutored 25+ students a week across five courses, from Discrete Mathematics to Introduction to Programming I-III
										</div>
									</div>

									<div className="relative pl-8 border-l-2 border-zinc-800">
										<div className="absolute w-3 h-3 bg-zinc-700 rounded-full -left-[7px] top-1"></div>
										<div className="text-sm text-zinc-500 mb-1">October 2022 - May 2026</div>
										<div className="text-zinc-300 font-medium">Student Technician</div>
										<div className="text-zinc-400 text-sm mt-1">
											Maurice A. Deane School of Law at Hofstra University. Managed and re-imaged 50+ machines, and trained 13+ technicians over three years.
										</div>
									</div>
								</div>
							</div>
						</Card>
					</div>

					{/* Education */}
					<div className="animate-fade-in-fast" style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
						<Card>
							<div className="p-8 md:p-12">
								<h2 className="text-2xl font-semibold text-zinc-100 mb-6 font-display">
									Education
								</h2>
								<div className="space-y-6">
									<div>
										<div className="text-zinc-300 font-medium">Hofstra University</div>
										<div className="text-zinc-500 text-sm">Fred DeMatteis School of Engineering and Applied Science &middot; Hempstead, NY</div>
									</div>

									<div className="space-y-4">
										<div className="relative pl-8 border-l-2 border-zinc-800">
											<div className="absolute w-3 h-3 bg-zinc-600 rounded-full -left-[7px] top-1"></div>
											<div className="text-sm text-zinc-500 mb-1">May 2026</div>
											<div className="text-zinc-300 font-medium">MS, Computer Science, Networking and Security</div>
											<div className="text-zinc-400 text-sm mt-1">
												Thesis: <span className="italic">Scaling Zero-Knowledge: MSM Acceleration on GPU and HPC</span>, advised by Dr. Xiang Fu
											</div>
										</div>

										<div className="relative pl-8 border-l-2 border-zinc-800">
											<div className="absolute w-3 h-3 bg-zinc-700 rounded-full -left-[7px] top-1"></div>
											<div className="text-sm text-zinc-500 mb-1">December 2025</div>
											<div className="text-zinc-300 font-medium">BS, Computer Science and Cybersecurity, Cum Laude</div>
											<div className="text-zinc-400 text-sm mt-1">
												Combined BS/MS program four graduate courses counted toward both degrees
											</div>
										</div>
									</div>

									<div className="text-zinc-400 text-sm">
										GPA 3.63 &middot; Dean's List 8 times
									</div>
								</div>
							</div>
						</Card>
					</div>

					{/* Skills Grid */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-fast" style={{ animationDelay: "0.4s", animationFillMode: "both" }}>
						<Card>
							<div className="p-6 md:p-8 h-full">
								<h3 className="text-xl font-semibold text-zinc-100 mb-4 font-display">
									Research Interests
								</h3>
								<ul className="space-y-2 text-zinc-400">
									<li className="flex items-start">
										Zero Knowledge Proof Systems
									</li>
									<li className="flex items-start">
										GPU and HPC Acceleration
									</li>
									<li className="flex items-start">
										Cryptographic Protocols
									</li>
									<li className="flex items-start">
										Applied Machine Learning
									</li>
									<li className="flex items-start">
										Knowledge Graphs and Ontologies
									</li>
									<li className="flex items-start">
										AI for Medical Device Reliability
									</li>
								</ul>
							</div>
						</Card>

						<Card>
							<div className="p-6 md:p-8 h-full">
								<h3 className="text-xl font-semibold text-zinc-100 mb-4 font-display">
									Technical Skills
								</h3>
								<ul className="space-y-2 text-zinc-400">
									<li className="flex items-start">
										GPU Programming (CUDA, Rust, SLURM)
									</li>
									<li className="flex items-start">
										Machine Learning (PyTorch, scikit-learn)
									</li>
									<li className="flex items-start">
										Cryptography &amp; Security
									</li>
									<li className="flex items-start">
										Systems and Embedded Programming
									</li>
									<li className="flex items-start">
										Full Stack Development
									</li>
									<li className="flex items-start">
										Agile / Scrum and Technical Leadership
									</li>
								</ul>
							</div>
						</Card>
					</div>

					{/* Current Focus */}
					<div className="animate-fade-in-fast" style={{ animationDelay: "0.5s", animationFillMode: "both" }}>
						<Card>
							<div className="p-8 md:p-12">
								<h2 className="text-2xl font-semibold text-zinc-100 mb-4 font-display">
									What I'm Working On
								</h2>
									<div className="text-zinc-400 leading-relaxed">
									<p className="mb-4">
										I'm a Research Engineer and Project Data Scientist in Hofstra's Department of Engineering, on NSF- and NIH-funded research applying AI to medical device reliability. I'm building a root-cause analysis pipeline for adverse events that pairs a cascade neural network with an ontology-backed knowledge graph from FDA data, benchmarked across 284 models on a SLURM GPU cluster.
									</p>
									<p className="mb-4">
										Before that I completed my master's thesis under Dr. Xiang Fu on GPU acceleration for zero-knowledge proofs. It produced <span className="italic">pallas-gpu</span>, a CUDA multi-scalar multiplication library wired into the Nova prover through Rust FFI, reaching a 17.89x speedup over CPU at 100M points on 8x A100.
									</p>
									<p>
										Alongside the research I keep building, mostly where security and machine learning meet. I led AirSecure, a senior design capstone that turns Raspberry Pi 5 scanners into a wireless intrusion detection system, classifying rogue access points and evil twins from captured 802.11 traffic and surfacing them in a Next.js dashboard. Before that came phishNet, a Chromium extension that flags phishing pages in real time at 87% accuracy, and Vessel, a deployment CLI with built-in vulnerability scanning that won the Pensar AI Hackathon. Elsewhere: Random Forest and MLP models predicting Formula 1 race outcomes, reinforcement learning agents on LunarLander, an ESP32 sensor node with a React Native companion app, and a self-hosted agentic pipeline I dispatch coding tasks to over WhatsApp.
									</p>
								</div>
								</div>
						</Card>
					</div>

					{/* Leadership & Honors */}
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-fast" style={{ animationDelay: "0.6s", animationFillMode: "both" }}>
						<Card>
							<div className="p-6 md:p-8 h-full">
								<h3 className="text-xl font-semibold text-zinc-100 mb-4 font-display">
									Leadership
								</h3>
								<div className="space-y-4 text-sm">
									<div>
										<div className="text-zinc-300 font-medium">Founder &amp; President, Hofstra C.O.D.E.</div>
										<div className="text-zinc-500">September 2023 - May 2025</div>
										<div className="text-zinc-400 mt-1">
											Founded and scaled Hofstra's largest computing club to 50+ members, securing partnerships with Red Hat, Disney, and non-profits
										</div>
									</div>
									<div>
										<div className="text-zinc-300 font-medium">Chapter Chair, ACM at Hofstra</div>
										<div className="text-zinc-500">September 2024 - August 2025</div>
										<div className="text-zinc-400 mt-1">
											Re-established the chapter and ran speaker sessions, networking events, and security workshops
										</div>
									</div>
								</div>
							</div>
						</Card>

						<Card>
							<div className="p-6 md:p-8 h-full">
								<h3 className="text-xl font-semibold text-zinc-100 mb-4 font-display">
									Competitions &amp; Honors
								</h3>
								<ul className="space-y-2 text-zinc-400 text-sm">
									<li className="flex items-start">
										Winner, Pros vs Joes CTF, Delaware 2025
									</li>
									<li className="flex items-start">
										Winner, Amazon CTF 2025 (Finalist, 2023)
									</li>
									<li className="flex items-start">
										Winner, Pensar AI Hackathon at Hofstra
									</li>
									<li className="flex items-start">
										Dean's List, 8 times
									</li>
									<li className="flex items-start">
										Cum Laude, BS Computer Science and Cybersecurity
									</li>
								</ul>
								<p className="text-zinc-500 text-sm mt-4 leading-relaxed">
									CTF focus areas: binary exploitation (format string and heap vulnerabilities), reverse engineering with Ghidra, and web exploitation.
								</p>
							</div>
						</Card>
					</div>

					{/* GitHub Contributions */}
					<div className="animate-fade-in-fast" style={{ animationDelay: "0.7s", animationFillMode: "both" }}>
						<Card>
							<div className="p-8 md:p-12">
								<h2 className="text-2xl font-semibold text-zinc-100 mb-6 font-display">
									GitHub Activity
								</h2>
								<GitHubContributions username="raham24" />
							</div>
						</Card>
					</div>

					{/* Resume Download */}
					<div className="text-center py-8 animate-fade-in-fast" style={{ animationDelay: "0.8s", animationFillMode: "both" }}>
						<a
							href="/resume.pdf"
							download="Raham_Butt_Resume.pdf"
							className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-zinc-600 rounded-lg transition-all duration-200 text-zinc-100 font-medium"
						>
							<svg
								className="w-5 h-5"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
								/>
							</svg>
							Download Resume
						</a>
					</div>
				</div>
			</div>
			{/* <Chatbot /> */}
		</div>
	);
}
