export default function Home() {
  return (
    <div className="bg-yellow-50 min-h-screen text-gray-800">
      <section className="flex flex-col items-center justify-center py-20 text-center bg-gradient-to-b from-yellow-200 to-yellow-50">
        <h1 className="text-5xl font-bold mb-4">QuackStack (QCK)</h1>
        <p className="text-xl mb-6">Quack. Stack. Moon. 🚀</p>
        <a
          href="https://www.dextools.io/app/en/token/53bb4d9424597efe25252110dac97eee0acf39b791acaeb3e2dc0e02517561636b537461636b"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold"
        >
          Buy Now
        </a>
      </section>

      <section className="py-16 px-8 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">About</h2>
        <p>
          Born in the pond, destined for the moon — QuackStack is the meme coin
          that’s here to unite the flock and stack those gains. 1,000,000,000
          total supply, fair launch, and a community stronger than a duck in a
          hurricane.
        </p>
      </section>

      <section className="py-16 px-8 bg-yellow-100">
        <h2 className="text-3xl font-bold mb-4">Tokenomics</h2>
        <ul className="list-disc list-inside">
          <li>Total Supply: 1,000,000,000 QCK</li>
          <li>Liquidity: Locked</li>
          <li>Contract: 53bb4d94...537461636b</li>
        </ul>
      </section>

      <section className="py-16 px-8">
        <h2 className="text-3xl font-bold mb-4">Roadmap</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Hatch — Launch token</li>
          <li>Grow the Flock — Community building</li>
          <li>Pond Party — Marketing & memes</li>
          <li>Quack to the Moon — Listings & expansion</li>
        </ol>
      </section>

      <section className="py-16 px-8 bg-yellow-100">
        <h2 className="text-3xl font-bold mb-4">Live Chart</h2>
        <iframe
          src="https://www.dextools.io/widget-chart/en/token/53bb4d9424597efe25252110dac97eee0acf39b791acaeb3e2dc0e02517561636b"
          width="100%"
          height="500"
          frameBorder="0"
        ></iframe>
      </section>

      <footer className="py-6 text-center bg-yellow-200">
        <p>
          <a
            href="https://x.com/QuackStackADA"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 hover:underline"
          >
            X (Twitter)
          </a>
          |
          <a
            href="https://discord.gg/gduFHBfj8y"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-2 hover:underline"
          >
            Discord
          </a>
        </p>
        <p className="mt-2 text-sm">
          © {new Date().getFullYear()} QuackStack. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
