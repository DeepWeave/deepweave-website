/** @format */

import React from "react";

export default function Values() {
	return (
		<div className='container flex justify-center items-center h-full sm:px-10rem'>
			<div className='flex flex-col justify-center items-center mt-10 md:mt-20 md:flex-row md:pl-5 md:mr-5'>
				<div className='flex flex-col items-center md:ml-5 md:items-start'>
					<h1 className='text-stone-600 text-2xl font-semibold uppercase tracking-wider text-center mt-3 sm:text-3xl md:text-left md:w-full lg:text-4xl'>
						Contact Me
					</h1>
					<p className='text-stone-600 mt-5 text-center tracking-wider px-20 md:text-left md:px-0 md:w-full'>
						You can contact me on &nbsp; 
						<a href="https://www.linkedin.com/in/ericjackson/" target="_blank"
							className='text-sky-700 italic font-semibold tracking-wider underline underline-offset-2 mt-3 hover:text-sky-800'>
								LinkedIn</a> or at eric.jackson@deepweave.com.
					</p>
				</div>
			</div>
		</div>
	);
}
