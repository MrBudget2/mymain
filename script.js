const futureLayer = document.getElementById("future");

futureLayer.addEventListener("click", function() {
    alert("You clicked the Future of AI layer!");
});

const detailsTitle = document.getElementById("details-title");
const detailsDescription = document.getElementById("details-description");

const pyramidLayers = {
    future: {
        title: "Future of Artificial Intelligence",

        description: "Explore what may come next in AI, including Artificial General Intelligence (AGI), more capable AI systems, and the possibilities and challenges of future technology.",

        milestones: [
            {
                year: "2023",
                name: "Multimodal AI Advances",
                description: "AI systems increasingly combined different forms of information, including text, images, audio, and video.",
                importance: "It expanded how people could interact with AI and how AI could understand information.",
                subfield: "Multimodal Artificial Intelligence",
                impact: "Multimodal systems can process different types of information, supporting applications such as image analysis, voice assistants, accessibility tools, and video understanding."
            },

            {
                year: "2024",
                name: "Advanced Reasoning and Multimodal Models",
                description: "AI models made further progress in reasoning, understanding different types of input, and assisting with complex tasks.",
                importance: "These developments moved AI beyond simple text generation towards more capable assistants.",
                subfield: "AI Reasoning and Multimodal Learning",
                impact: "These developments support more capable AI assistants that can analyse complex information, understand different media, and help with tasks in education, business, and research."
            },

            {
                year: "Future",
                name: "Artificial General Intelligence (AGI)",
                description: "AGI refers to a hypothetical AI system capable of performing a broad range of intellectual tasks at a level comparable to humans.",
                importance: "AGI raises important questions about technological progress, safety, responsibility, and the future relationship between humans and machines.",
                subfield: "Artificial General Intelligence Research",
                impact: "If achieved, AGI could transform areas such as science, education, healthcare, and business. However, its development raises important questions about safety, control, and responsibility."
            }
        ]
    },

    generative: {
        title: "Generative AI and Large Language Models",

        description: "This period focuses on AI systems that can generate text, images, music, and other content. Large Language Models have changed how people communicate and work with AI.",

        milestones: [
            {
                year: "2014",
                name: "Generative Adversarial Networks (GANs)",
                description: "Ian Goodfellow and his colleagues introduced GANs, a technique involving two neural networks competing to generate increasingly realistic data.",
                importance: "GANs helped advance AI-generated images and other synthetic content.",
                subfield: "Generative AI and Deep Learning",
                impact: "GANs helped create realistic synthetic images, videos, and other data, influencing creative tools, research, and digital media."
            },

            {
                year: "2017",
                name: "The Transformer Architecture",
                description: "Researchers at Google published the paper Attention Is All You Need, introducing the Transformer architecture.",
                importance: "Transformers became a major foundation for modern large language models.",
                subfield: "Natural Language Processing and Deep Learning",
                impact: "Transformers became the foundation of many modern language models, powering tools for translation, writing, summarisation, and conversational AI."
            },

            {
                year: "2022",
                name: "ChatGPT Launch",
                description: "OpenAI introduced ChatGPT, making conversational AI widely accessible to the public.",
                importance: "It brought generative AI into everyday life, education, business, and software development.",
                subfield: "Generative AI and Large Language Models",
                impact: "It made conversational AI widely accessible, helping people use AI for learning, writing, research, brainstorming, and everyday tasks."
            }
        ]
    },

    machine: {
        title: "Machine Learning and Deep Learning",

        description: "AI systems began learning patterns from data. Deep learning made major advances in image recognition, speech recognition, and many other applications.",

        milestones: [
            {
                year: "1986",
                name: "Backpropagation Becomes Influential",
                description: "Researchers published influential work demonstrating how backpropagation could train multilayer neural networks.",
                importance: "It helped make training deeper neural networks more practical.",
                subfield: "Neural Networks and Deep Learning",
                impact: "It made it easier to train multi-layer neural networks, contributing to advances in image recognition, speech recognition, and other AI applications."
            },

            {
                year: "1997",
                name: "Deep Blue Defeats Garry Kasparov",
                description: "IBM's Deep Blue computer defeated world chess champion Garry Kasparov in a match.",
                importance: "It demonstrated the power of specialised computing and search techniques in complex strategic games.",
                subfield: "Game-Playing AI and Search Algorithms",
                impact: "It demonstrated how specialised computers could compete with top human players, influencing research in strategic decision-making and game-playing AI."
            },

            {
                year: "2012",
                name: "AlexNet and the Deep Learning Breakthrough",
                description: "AlexNet, a deep convolutional neural network, achieved a major success in the ImageNet image-recognition competition.",
                importance: "It helped spark widespread interest in deep learning and transformed computer vision.",
                subfield: "Deep Learning and Computer Vision",
                impact: "It improved image recognition and helped accelerate AI applications in medical imaging, self-driving technology, and visual search."
            }
        ]
    },

    symbolic: {
        title: "Symbolic AI and Expert Systems",

        description: "Researchers built AI systems using rules, logic, and stored knowledge to solve problems that normally require human expertise.",

        milestones: [
            {
                year: "1956",
                name: "Logic Theorist",
                description: "Allen Newell, Herbert Simon, and Cliff Shaw developed Logic Theorist, an early AI program capable of proving mathematical theorems.",
                importance: "It demonstrated that computers could perform certain kinds of logical reasoning.",
                subfield: "Symbolic AI and Automated Reasoning",
                impact: "It demonstrated that computers could help solve mathematical problems, influencing later reasoning and problem-solving software."
            },

            {
                year: "1966",
                name: "ELIZA Chatbot",
                description: "Joseph Weizenbaum created ELIZA, a computer program that simulated conversation by recognising patterns in human language.",
                importance: "It became an important early example of human-computer conversation.",
                subfield: "Natural Language Processing",
                impact: "It demonstrated how computers could simulate conversations, influencing the development of chatbots and conversational interfaces."
            },

            {
                year: "1980s",
                name: "Rise of Expert Systems",
                description: "Expert systems became widely used in organisations. These programs used stored knowledge and rules to help solve specialised problems.",
                importance: "They demonstrated how AI could support practical decision-making in industries.",
                subfield: "Knowledge-Based Systems and Expert Systems",
                impact: "Expert systems helped businesses and professionals make decisions in areas such as medicine, finance, and engineering."
            }
        ]
    },

    foundations: {
        title: "Foundations of Artificial Intelligence",

        description: "This period contains the early ideas that made AI possible, including mathematical logic, computing, Alan Turing's work, and the beginnings of the field.",

        milestones: [
            {
                year: "1943",
                name: "The First Mathematical Model of a Neural Network",
                description: "Warren McCulloch and Walter Pitts published a mathematical model of artificial neurons. Their work helped establish the theoretical foundations of neural networks.",
                importance: "It showed how simplified brain-like units could perform logical computations.",
                subfield: "Neural Networks",
                impact: "It helped inspire technologies used in image recognition, speech recognition, and modern AI systems."
            },

           {
                year: "1950",
                name: "Alan Turing and the Turing Test",
                description: "Alan Turing published Computing Machinery and Intelligence. He proposed the imitation game, which became known as the Turing Test.",
                importance: "It introduced an influential way to discuss whether machines could demonstrate intelligent behaviour.",
                subfield: "AI Philosophy and Natural Language Processing",
                impact: "It influenced discussions about intelligent machines and how people evaluate conversational AI."
            },

            {
                year: "1956",
                name: "The Dartmouth Conference",
                description: "Researchers gathered at Dartmouth College for a summer research project on artificial intelligence. The proposal helped establish AI as a research field.",
                importance: "It helped give the field its name and brought researchers together to study machine intelligence.",
                subfield: "Artificial Intelligence Research",
                impact: "It helped establish the research community that eventually contributed to AI applications in education, healthcare, business, and technology."
            },
        ]
    }
};

Object.keys(pyramidLayers).forEach(function(layerId) {
    const layer = document.getElementById(layerId);

    layer.addEventListener("click", function() {

        document.querySelectorAll(".pyramid-layer").forEach(function(item) {
            item.classList.remove("active");
        });

        layer.classList.add("active");

        detailsTitle.textContent = pyramidLayers[layerId].title;
        detailsDescription.textContent = pyramidLayers[layerId].description;

        const milestoneList = document.getElementById("milestone-list");

        milestoneList.innerHTML = "";

        pyramidLayers[layerId].milestones.forEach(function(milestone) {

            milestoneList.innerHTML += `
                <div class="milestone-card">

                    <h3>${milestone.year} - ${milestone.name}</h3>

                    <p>${milestone.description}</p>

                    <p><strong>Why it matters:</strong> ${milestone.importance}</p>
                    <p><strong>AI Subfield:</strong> ${milestone.subfield}</p>

                    <p><strong>Real-world Impact:</strong> ${milestone.impact}</p>

                </div>
            `;

        });

    });
});
