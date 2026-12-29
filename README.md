# Subnet Studio

An offline IPv4 address planner for a campus or small office. Open index.html in a modern browser. No server, accounts or package installation needed.

![Dashboard](preview.png)

## A two-minute demonstration

1. Start with University campus. At 20% growth the five departments occupy 608 of 1,024 addresses. The largest subnet is 10.24.0.0/24.
2. Increase growth to 50%. Student Wi-Fi crosses the /24 threshold. Compare the resulting allocation and free space.
3. Select Capacity challenge. Change the parent from 172.16.0.0/24 to 172.16.0.0/23. The shortfall disappears and export becomes available.
4. Download a CSV for the address ranges or print the plan to PDF.

## Algorithm and scope

For each group, round projected devices upward and add three addresses for the network, gateway and broadcast. Round that total up to a power of two. Sort by descending block size, then allocate sequentially from the aligned parent. Every preceding block size is a multiple of the next block size, so each start is aligned. Runtime is O(n log n), with O(n) storage.

The app models conventional IPv4 LANs only. It assumes a completely available parent block. It does not check live network usage, reserve external infrastructure or configure devices. Edits stay in the current tab and are discarded on refresh. The examples are fictional.

## Verification

Run `node test.js` using Node.js. The tests exercise the calculation function from the HTML file directly. Cases include prefix boundaries, invalid octets, unaligned networks, duplicate names, exact fits, overflow, high addresses and 1,000 generated plans checked for alignment, size and non-overlap.
