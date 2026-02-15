const Queue = require("bull");

const jobQueue = new Queue("userQueue", {
    redis: {
        host: "127.0.0.1",
        port: 6379
    }
});

jobQueue.process(async (job) => {

    console.log("Processing job:", job.data);

    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log("Job completed");

});

module.exports = jobQueue;
