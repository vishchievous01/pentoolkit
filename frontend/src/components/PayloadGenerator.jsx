import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Copy, Download, Send, Shield, AlertCircle, Code, Eye, EyeOff } from 'lucide-react';

const PayloadGenerator = () => {
    const [templates, setTemplates] = useState([]);
    const [selectedTemplate, setSelectedTemplate] = useState(null);
    const [parameters, setParameters] = useState({});
    const [generatedPayload, setGeneratedPayload] = useState('');
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);
    const [selectedVulnType, setSelectedVulnType] = useState('all');
    const [selectedDifficulty, setSelectedDifficulty] = useState('all');
    const [showPayload, setShowPayload] = useState(true);

    const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api';

    useEffect(() => {
        fetchTemplates();
    }, []);

    const fetchTemplates = async () => {
        try {
            const response = await axios.get(`${API_BASE}/templates/`);
            const data = response.data.results || response.data;
            setTemplates(data);
            if (data.length > 0) {
                handleTemplateSelect(data[0]);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleTemplateSelect = (template) => {
        setSelectedTemplate(template);
        const newParams = {};
        Object.keys(template.parameters).forEach(key => {
            newParams[key] = template.parameters[key];
        });
        setParameters(newParams);
        setGeneratedPayload('');
    };

    const handleParameterChange = (key, value) => {
        setParameters(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const generatePayload = async () => {
        if (!selectedTemplate) {
            alert('Please select a template');
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post(
                `${API_BASE}/templates/${selectedTemplate.id}/generate/`,
                {
                    parameters: parameters,
                    export_format: 'html'
                }
            );
            setGeneratedPayload(response.data.payload_code);
        } catch (error) {
            console.error('Error:', error);
            alert('Error generating payload');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedPayload);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const downloadPayload = () => {
        if (!generatedPayload) {
            alert('Generate a payload first');
            return;
        }

        const element = document.createElement('a');
        const file = new Blob([generatedPayload], {type: 'text/plain'});
        element.href = URL.createObjectURL(file);
        element.download = `${selectedTemplate.name}_${Date.now()}.html`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const filteredTemplates = templates.filter(template => {
        const vulnMatch = selectedVulnType === 'all' || template.vulnerability_type === selectedVulnType;
        const diffMatch = selectedDifficulty === 'all' || template.difficulty === selectedDifficulty;
        return vulnMatch && diffMatch;
    });

    const vulnColors = {
        csrf: { bg: 'bg-blue-900/30', border: 'border-blue-500', text: 'text-blue-300', badge: 'bg-blue-600' },
        xss: { bg: 'bg-red-900/30', border: 'border-red-500', text: 'text-red-300', badge: 'bg-red-600' },
        sqli: { bg: 'bg-purple-900/30', border: 'border-purple-500', text: 'text-purple-300', badge: 'bg-purple-600' },
        lfi: { bg: 'bg-orange-900/30', border: 'border-orange-500', text: 'text-orange-300', badge: 'bg-orange-600' },
        xxe: { bg: 'bg-pink-900/30', border: 'border-pink-500', text: 'text-pink-300', badge: 'bg-pink-600' },
        ssrf: { bg: 'bg-yellow-900/30', border: 'border-yellow-500', text: 'text-yellow-300', badge: 'bg-yellow-600' },
        ssti: { bg: 'bg-cyan-900/30', border: 'border-cyan-500', text: 'text-cyan-300', badge: 'bg-cyan-600' },
        idor: { bg: 'bg-indigo-900/30', border: 'border-indigo-500', text: 'text-indigo-300', badge: 'bg-indigo-600' },
        cmdi: { bg: 'bg-rose-900/30', border: 'border-rose-500', text: 'text-rose-300', badge: 'bg-rose-600' },
        path: { bg: 'bg-lime-900/30', border: 'border-lime-500', text: 'text-lime-300', badge: 'bg-lime-600' },
        race: { bg: 'bg-violet-900/30', border: 'border-violet-500', text: 'text-violet-300', badge: 'bg-violet-600' },
    };

    const colors = vulnColors[selectedTemplate?.vulnerability_type] || vulnColors.csrf;

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
            {/* Header Section */}
            <div className="border-b border-slate-700 bg-slate-900/50 backdrop-blur">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Shield className="w-8 h-8 text-cyan-400" />
                        <h1 className="text-4xl font-bold text-white">PenToolKit</h1>
                    </div>
                    <p className="text-slate-400 text-lg">Professional Penetration Testing Payload Generator & Reference</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                    {/* Left Sidebar - Filters & Templates */}
                    <div className="lg:col-span-1 space-y-4">

                        {/* Filter Section */}
                        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur">
                            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                                <AlertCircle size={16} className="text-cyan-400" />
                                Filters
                            </h3>

                            {/* Vulnerability Type Filter */}
                            <div className="mb-4">
                                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 block">
                                    Vulnerability Type
                                </label>
                                <select
                                    value={selectedVulnType}
                                    onChange={(e) => setSelectedVulnType(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-600 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-cyan-400"
                                >
                                    <option value="all">All Types</option>
                                    <option value="csrf">CSRF</option>
                                    <option value="xss">XSS</option>
                                    <option value="sqli">SQL Injection</option>
                                    <option value="lfi">LFI</option>
                                    <option value="xxe">XXE</option>
                                    <option value="ssrf">SSRF</option>
                                    <option value="ssti">SSTI</option>
                                    <option value="idor">IDOR</option>
                                    <option value="cmdi">Command Injection</option>
                                    <option value="path">Path Traversal</option>
                                    <option value="race">Race Condition</option>
                                </select>
                            </div>

                            {/* Difficulty Filter */}
                            <div>
                                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 block">
                                    Difficulty
                                </label>
                                <div className="space-y-2">
                                    {['all', 'easy', 'medium', 'hard'].map(level => (
                                        <button
                                            key={level}
                                            onClick={() => setSelectedDifficulty(level)}
                                            className={`w-full text-left px-3 py-2 rounded text-sm capitalize transition ${
                                                selectedDifficulty === level
                                                    ? 'bg-cyan-600 text-white'
                                                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                                            }`}
                                        >
                                            {level === 'all' ? 'All Levels' : level}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Templates List */}
                        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 backdrop-blur">
                            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                                <Code size={16} className="text-cyan-400" />
                                Templates ({filteredTemplates.length})
                            </h3>

                            <div className="space-y-2 max-h-[600px] overflow-y-auto">
                                {filteredTemplates.length === 0 ? (
                                    <p className="text-slate-400 text-sm">No templates match filters</p>
                                ) : (
                                    filteredTemplates.map(template => {
                                        const tColor = vulnColors[template.vulnerability_type];
                                        return (
                                            <button
                                                key={template.id}
                                                onClick={() => handleTemplateSelect(template)}
                                                className={`w-full text-left p-3 rounded-lg transition border-2 ${
                                                    selectedTemplate?.id === template.id
                                                        ? `${tColor.bg} ${tColor.border} border-opacity-100`
                                                        : 'bg-slate-700/30 border-slate-600 border-opacity-50 hover:bg-slate-700/50'
                                                }`}
                                            >
                                                <div className="font-semibold text-sm text-white">{template.name}</div>
                                                <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-1 rounded ${tColor.badge} text-white font-semibold`}>
                            {template.vulnerability_type.toUpperCase()}
                          </span>
                                                    <span className={`text-xs ${tColor.text}`}>
                            {template.difficulty === 'easy' && '●'}
                                                        {template.difficulty === 'medium' && '● ●'}
                                                        {template.difficulty === 'hard' && '● ● ●'}
                          </span>
                                                </div>
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Main Content - Generator */}
                    <div className="lg:col-span-3 space-y-6">

                        {selectedTemplate && (
                            <>
                                {/* Template Info Card */}
                                <div className={`${colors.bg} border-2 ${colors.border} rounded-lg p-6 backdrop-blur`}>
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h2 className="text-3xl font-bold text-white mb-2">{selectedTemplate.name}</h2>
                                            <p className="text-slate-300 mb-4">{selectedTemplate.description}</p>
                                        </div>
                                        <span className={`${colors.badge} text-white px-4 py-2 rounded-lg font-bold text-sm whitespace-nowrap`}>
                      {selectedTemplate.vulnerability_type.toUpperCase()}
                    </span>
                                    </div>

                                    <div className="flex gap-3 flex-wrap">
                                        <div className="px-3 py-1 bg-slate-700/50 border border-slate-600 rounded-full">
                      <span className="text-slate-300 text-sm">
                        Difficulty: <span className="font-bold">{selectedTemplate.difficulty.toUpperCase()}</span>
                      </span>
                                        </div>
                                        <div className="px-3 py-1 bg-slate-700/50 border border-slate-600 rounded-full">
                      <span className="text-slate-300 text-sm">
                        Language: <span className="font-bold">{selectedTemplate.language.toUpperCase()}</span>
                      </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Parameters Form */}
                                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 backdrop-blur">
                                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                        <AlertCircle size={20} className="text-yellow-400" />
                                        Configure Payload Parameters
                                    </h3>

                                    <div className="space-y-4 mb-6">
                                        {Object.entries(parameters).map(([key, value]) => (
                                            <div key={key}>
                                                <label className="block text-sm font-semibold text-white mb-2 capitalize">
                                                    {key.replace(/_/g, ' ')}
                                                    <span className="text-red-400 ml-1">*</span>
                                                </label>
                                                <input
                                                    type="text"
                                                    value={value}
                                                    onChange={(e) => handleParameterChange(key, e.target.value)}
                                                    placeholder={`Enter ${key}`}
                                                    className="w-full bg-slate-900 border-2 border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={generatePayload}
                                        disabled={loading}
                                        className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2 text-lg"
                                    >
                                        <Send size={20} />
                                        {loading ? 'Generating Payload...' : 'Generate Payload'}
                                    </button>
                                </div>

                                {/* Generated Payload */}
                                {generatedPayload && (
                                    <div className="bg-slate-800/50 border-2 border-green-600/50 rounded-lg p-6 backdrop-blur">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                                <Code size={24} className="text-green-400" />
                                                Generated Payload
                                            </h3>
                                            <button
                                                onClick={() => setShowPayload(!showPayload)}
                                                className="text-slate-400 hover:text-white transition p-2"
                                            >
                                                {showPayload ? <EyeOff size={20} /> : <Eye size={20} />}
                                            </button>
                                        </div>

                                        {showPayload && (
                                            <div className="bg-black border border-slate-700 rounded-lg p-4 mb-4 max-h-96 overflow-y-auto font-mono text-sm">
                        <pre className="text-green-400 whitespace-pre-wrap break-words text-xs leading-relaxed">
                          {generatedPayload}
                        </pre>
                                            </div>
                                        )}

                                        <div className="flex gap-3">
                                            <button
                                                onClick={copyToClipboard}
                                                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
                                            >
                                                <Copy size={18} />
                                                {copied ? 'Copied to Clipboard!' : 'Copy to Clipboard'}
                                            </button>
                                            <button
                                                onClick={downloadPayload}
                                                className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
                                            >
                                                <Download size={18} />
                                                Download File
                                            </button>
                                        </div>

                                        <div className="mt-4 p-4 bg-yellow-900/30 border border-yellow-600/50 rounded-lg">
                                            <p className="text-yellow-300 text-sm">
                                                ⚠️ <strong>Legal Notice:</strong> Use only on systems you own or have explicit permission to test.
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PayloadGenerator;