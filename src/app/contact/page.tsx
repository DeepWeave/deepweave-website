/** @format */

import React from "react";

export default function Values() {
	return (
		<div className='container flex justify-center items-center h-full px-10 pb-10'>
			<div className='flex flex-col justify-center items-center mt-10 md:mt-40'>
				<h2 className='text-stone-600 text-3xl font-semibold uppercase tracking-wider text-center mt-3 md:w-full lg:text-left lg:text-4xl'>
					Contact
				</h2>
				<p className='text-stone-600 mt-5 text-center tracking-wider italic w-3/4 text-xl md:w-full lg:text-left'>
					You can contact me on &nbsp; 
					<a href="https://www.linkedin.com/in/ericjackson/" target="_blank"
						   className='text-sky-700 italic font-semibold tracking-wider underline underline-offset-2 mt-3 hover:text-sky-800'>
							LinkedIn</a> or at eric.jackson@deepweave.com.
				</p>
			</div>
		</div>
	);
}
