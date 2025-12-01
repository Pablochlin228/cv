const cy = cytoscape({
    container: document.getElementById('placeForNodes'),
    style: [
        {
            selector: 'node',
            style: {
                'shape': 'round-rectangle',
                'background-color': 'rgba(32, 26, 183, 1)',
                'label': 'data(label)',
                'color': '#fff',
                'text-valign': 'center',
                'text-halign': 'center',
                'font-size': 8,
                'text-wrap': 'wrap',
                'text-max-width': 100,
                'width': 'label',
                'height': 'label',
                'padding': '8px',
                'font-family':'"Science Gothic", sans-serif'
            }
        },
        {
            selector: '#me',
            style: {
                'background-color': 'rgb(23, 23, 116)',
                'font-size': 9,
                'font-weight': 'bold',
                'text-max-width': 100
            }
        },
        {
            selector: 'edge',
            style: {
                'width': 2,
                'line-color': 'rgba(248, 247, 250, 1)',
                'target-arrow-color': 'rgba(28, 24, 102, 1)',
                'target-arrow-shape': 'triangle',
                'curve-style': 'bezier'
            }
        }
    ],
    elements: {
        nodes: [
            {
                data: {
                    id: 'me',
                    label: 'Черкасов Павло\nСтудент 2 курсу IT STEP College'
                }
            },
            { data: { id: 'c++', label: 'C++' } },
            { data: { id: 'design', label: 'Design' } },
            { data: { id: 'frontend', label: 'Frontend\nHTML,CSS,JS' } }
        ],
        edges: [
            { data: { id: 'e1', source: 'me', target: 'c++' } },
            { data: { id: 'e2', source: 'me', target: 'design' } },
            { data: { id: 'e3', source: 'me', target: 'frontend' } },
            { data: { id: 'e4', source: 'c++', target: 'design' } },
            { data: { id: 'e5', source: 'c++', target: 'frontend' } },
            { data: { id: 'e6', source: 'design', target: 'frontend' } },
            { data: { id: 'e7', source: 'design', target: 'c++' } },
            { data: { id: 'e8', source: 'frontend', target: 'c++' } },
            { data: { id: 'e9', source: 'frontend', target: 'design' } }
        ]
    },
    layout: { name: 'concentric', padding: 20 },
    userZoomingEnabled: false
});

cy.on('tap', 'node', function (evt) {
    const nodeId = evt.target.id();
    if(nodeId === 'me') {
        document.getElementById('generalInfo').classList.add('active');
    }
    else if(nodeId === 'c++') {
        document.getElementById('cInfo').classList.add('active');
    }
    else if(nodeId === 'frontend') {
        document.getElementById('fInfo').classList.add('active');
    }
    else if(nodeId === 'design') {
        document.getElementById('dInfo').classList.add('active');
    }
});

function closePanel() {
    document.getElementById('generalInfo').classList.remove('active');
    document.getElementById('cInfo').classList.remove('active');
    document.getElementById('fInfo').classList.remove('active');
    document.getElementById('dInfo').classList.remove('active');
}

cy.on('tap', function (evt) {
    if (evt.target === cy) {
        closePanel();
    }
});