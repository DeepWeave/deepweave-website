/** @format */

import React from "react";
import { serviceObjects } from "../data";
import Link from "next/link";

function articleTitle (title: string, href: string) {
	let result;
	if (href !== "") {
		result = (
			<a
				href={href}
				target='_blank'
				rel='noopener noreferrer'
			>
				<h2 className='text-sky-700 text-xl italic font-semibold tracking-wider underline underline-offset-2 mt-3 hover:text-sky-800'>
					{title}
				</h2>
			</a>
		)
	} else {
		result = (
			<h2 className='text-stone-600 text-xl italic font-semibold tracking-wider mt-3'>
				{title}
			</h2>
		);
	}
	return result;
}

export default function Services() {
	return (
		<>
			<div className='container flex justify-center items-center h-full px-10 mb-10'>
				<div className='flex flex-col justify-center items-center mt-10 md:mt-20'>
					<h2 className='text-stone-600 text-3xl font-semibold uppercase tracking-wider text-left mt-3 md:text-left md:w-full lg:text-4xl'>
						WHAT I DO
					</h2>
					<p className='text-stone-600 tracking-wider text-base mt-5'>
						Before I moved to the government and nonprofit world, I worked as a product manager in software
						startups that delivered cutting-edge technologies. Startup product managers don&apos;t design,
						build, market, or sell the product, or have authority over those who do. Their role is
						to shepherd the product from vision to delivery, ensuring the final result remains true to the
						vision and addresses both the company&apos;s and customers&apos; needs.
					</p>
					<p className='text-stone-600 tracking-wider text-base mt-5'>
						Successful product managers understand the larger system and see how its parts work together.
						They operate in many different worlds at once, interpreting and coordinating between them. They
						identify strategic paths through conflict and constraint and drive execution of a plan even as it
						evolves in response to shifting conditions and learning. They assess and convey the value and
						impact of the product for both customers and company. And they do it without formal authority
						over anyone.
					</p>
					<p className='text-stone-600 tracking-wider text-base mt-5'>
						These days I use the same skills in service to my community, helping organizations implement
						new tools and programs, reimagine impact, and build stronger networks to create connected,
						resilient communities. My roles range from hands-on implementation to formal leadership to simply
						catalyzing latent organizational capacities. I work both through paid engagements and as a volunteer, including
						chairing the System Performance Committee of the&nbsp;
						<a href="https://www.ashevillenc.gov/projects/asheville-buncombe-continuum-of-care/" target="_blank"
						   className='text-sky-700 italic font-semibold tracking-wider underline underline-offset-2 mt-3 hover:text-sky-800'>
							Asheville-Buncombe Continuum of Care</a> for homelessness. In my free time,
						I think and write about building resilient and just systems in my newsletter,&nbsp;
						<a href="https://deepweave.substack.com/" target="_blank" rel='noopener noreferrer'>
							<span className='text-sky-700 italic font-semibold tracking-wider underline underline-offset-2 mt-3 hover:text-sky-800'>
								Resilient Change
							</span>
						</a>.
					</p>
					<h3 className='text-stone-600 font-semibold tracking-wider text-2xl text-left mt-5 md:text-left md:w-full'>
						How I Can Help
					</h3>
					<p className='text-stone-600 tracking-wider text-base mt-5'>
						Community organizations don&apos;t usually have product managers, but their work can require similar
						skills. In a way they are like perpetual startups, constantly seeking funding and scrappily
						figuring out what does or doesn&apos;t help them fulfill their mission. Here are a few ways
						I&apos;ve helped with those challenges:
					</p>
					<ul className='list-disc pl-6 mt-2'>
						<li className='text-stone-600 mt-1'>
							<b>Creating systems for evaluation, reporting, & learning.</b> Simple counts of people served
							or supplies provided are important, but don’t tell you how people and the community were
							impacted or how changes in process might improve the results. Organizations often could
							gain that information, but lack the systems and processes to do so.
						</li>
						<li className='text-stone-600 mt-1'>
							<b>Collaborating with other organizations.</b> Collaborative ventures frequently struggle to
							realize their potential value, even when everyone is bought in. From differing incentives and
							cultures to incompatible technologies, successful implementation faces a range of challenges
							and always requires an effective framework for collaboration and an iterative collective learning process.
						</li>
						<li className='text-stone-600 mt-1'>
							<b>Implementing a strategic plan.</b> Strategic planning often yields a valuable plan that
							then gathers metaphorical dust in a folder somewhere. Implementation requires identifying
							ways to integrate changes into day-to-day activities that can actually lead to the desired
							new state.
						</li>
						<li className='text-stone-600 mt-1'>
							<b>Purchasing & implementing new software systems.</b> Identifying and implementing a new
							donor, case management, financial, or other system not only requires gathering and balancing
							requirements across multiple stakeholders, it also requires careful thought about how people,
							process, technology, and data play into a successful implementation.
						</li>
						<li className='text-stone-600 mt-1'>
							<b>Managing complex and high-risk projects.</b> Many projects and new programs are similar
							enough to what has been done before that they just need a skilled project manager. But
							projects with significant uncertainty call for strategic skills to assess connections to
							the larger system and build learning into the process.
						</li>
					</ul>
					<h3 className='text-stone-600 font-semibold tracking-wider text-2xl text-left mt-5 md:text-left md:w-full'>
						My Toolbox
					</h3>
					<p className='text-stone-600 tracking-wider text-base mt-5'>
						Process skills like leadership, facilitation, general management, and project management are
						foundational for project success, however, my data and technology skills are important as well.
						Key tools in my technical toolbox include:
					</p>
					<ul className='list-disc pl-6 mt-2'>
						<li className='text-stone-600 mt-1'>
							<b>Data analysis and management.</b> I regularly use Excel and Google Sheets and have
							worked with both Python and R for data analysis and visualization. I also have
							experience creating and managing data collection, reporting, and governance systems.
						</li>
						<li className='text-stone-600 mt-1'>
							<b>IT security and governance.</b> While I am not a security specialist,
							I have significant experience in IT management, including designing for security and resilience.
						</li>
						<li className='text-stone-600 mt-1'>
							<b>Software development.</b> I have designed, implemented, and managed software systems in
							a wide variety of languages and environments. Languages and frameworks: Javascript, Node,
							React, Python, SQL, Google Apps Script, Java, C#, C. Environments: Amazon Web Services, Heroku, Linux, MacOS,
							Windows. Databases: PostgreSQL, SQL Server, MySQL. These are all technologies that I have
							used in the last few years; my career has included many more, and I can pick up new
							environments and languages as needed.
						</li>
					</ul>
				</div>
			</div>
		</>
	);
}
