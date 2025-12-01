/** @type {{reactCompiler: boolean, images: {remotePatterns: [{protocol: string, hostname: string}]}}} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
	images:{
	  remotePatterns:[
		  {protocol:'https',hostname:'webcademy.ru'},
	  ]
	}
};

export default nextConfig;
