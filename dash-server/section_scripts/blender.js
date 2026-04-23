'use strict';
const SerialPortHandler = require('../SerialStructure/serialCommunication');
const sleep = async(ms) => new Promise(resolve => setTimeout(resolve, ms));

function check_res(res, err_msg) {
    if (res.response_name !== "Command Completed") {
        console.log("Exiting");
        console.log(`${JSON.stringify(res)}`);
        throw new Error(err_msg);
    }
}

let recipe;

if (process.argv.length < 3) {
    console.log('Less Than Needed Input Provided. Exiting');
    process.exit(0);
} else if (process.argv.length > 3) {
    console.log('More Than Needed Input Provided. Exiting');
    process.exit(0);
}

let blender;

(async () => {

    
    if (process.argv[2] === "1") {
        blender = new SerialPortHandler('B1', 115200, "Blender1");
    } else if (process.argv[2] === "2") {
        blender = new SerialPortHandler('B2', 115200, "Blender2"); 
    } else {
        console.log("Input Invalid");
        process.exit(0);
    }

    await sleep(4000);

    let res = await blender.services({ command: "bgantry_goto", speed: "150", given_position: "85" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    res = await blender.services({ command: "blender_start" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    res = await blender.services({ command: "bgantry_goto_with_steps", speed: "150", given_position: "140", delay: "500", steps: "1" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    await blender.sleep(5000);

    res = await blender.services({ command: "bgantry_goto_with_steps", speed: "150", given_position: "80", delay: "0", steps: "10" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    await blender.sleep(2000);

    res = await blender.services({ command: "bgantry_goto", speed: "150", given_position: "140" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    res = await blender.services({ command: "blender_stop" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    res = await blender.services({ command: "bgantry_goto", speed: "150", given_position: "60" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    await blender.sleep(2000);

    res = await blender.services({ command: "bgantry_goto", speed: "150", given_position: "85" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    res = await blender.services({ command: "blender_start" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    res = await blender.services({ command: "bgantry_goto", speed: "150", given_position: "140" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    res = await blender.services({ command: "bgantry_goto", speed: "150", given_position: "80" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    res = await blender.services({ command: "blender_stop" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    res = await blender.services({ command: "bgantry_home" });
    console.log(`Outer: ${JSON.stringify(res)}\n`);
    check_res(res);

    process.exit(0);
})();

// process.on('SIGTERM', async() => {
//     if (blender.port && blender.isConnected) {
//         blender.port.close();
//     }
//     await sleep(5000);
//     process.exit();
// });

// process.on('SIGINT', async() => {
//     if (blender.port && blender.isConnected) {
//         blender.port.close();
//     }
//     await sleep(5000);
//     process.exit();
// });

// process.on('null', async() => {
//     if (blender.port && blender.isConnected) {
//         blender.port.close();
//     }
//     await sleep(5000);
//     process.exit();
// });