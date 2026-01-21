
import React, { useState } from 'react';
import { useAppData } from '../hooks/useAppData';
import { Team, Program, Winner, TeamName, SiteContent, BlogPost } from '../types';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';

const EditProgramForm = ({ program, onSave, onCancel }: { program: Program | Partial<Program>, onSave: (program: Program) => void, onCancel: () => void }) => {
  const [localProgram, setLocalProgram] = useState<Program | Partial<Program>>(JSON.parse(JSON.stringify(program)));

  const handleWinnerChange = (prize: 'firstPrize' | 'secondPrize' | 'thirdPrize', field: keyof Winner, value: string | number) => {
    setLocalProgram(prev => {
        const updatedProgram = { ...prev };
        if (!updatedProgram[prize]) {
            updatedProgram[prize] = { name: '', team: TeamName.Fuerza, grade: '', point: 0 };
        }
        (updatedProgram[prize] as any)[field] = value;
        return updatedProgram;
    });
  };

  const WinnerFields = ({ prizeKey, prizeName }: { prizeKey: 'firstPrize' | 'secondPrize' | 'thirdPrize', prizeName: string }) => (
    <div className="border p-4 rounded-md space-y-2">
      <h4 className="font-semibold">{prizeName}</h4>
      <input type="text" placeholder="Winner Name" value={localProgram[prizeKey]?.name || ''} onChange={(e) => handleWinnerChange(prizeKey, 'name', e.target.value)} className="w-full border p-1 rounded"/>
      <select value={localProgram[prizeKey]?.team || ''} onChange={(e) => handleWinnerChange(prizeKey, 'team', e.target.value as TeamName)} className="w-full border p-1 rounded">
        {Object.values(TeamName).map(tn => <option key={tn} value={tn}>{tn}</option>)}
      </select>
      <input type="text" placeholder="Grade" value={localProgram[prizeKey]?.grade || ''} onChange={(e) => handleWinnerChange(prizeKey, 'grade', e.target.value)} className="w-full border p-1 rounded"/>
      <input type="number" placeholder="Points" value={localProgram[prizeKey]?.point || ''} onChange={(e) => handleWinnerChange(prizeKey, 'point', parseInt(e.target.value) || 0)} className="w-full border p-1 rounded"/>
    </div>
  );
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-semibold mb-4">{program.id ? 'Edit' : 'Create'}: {localProgram.name}</h3>
        <div className="space-y-4">
            <input type="text" placeholder="Program Name" value={localProgram.name || ''} onChange={e => setLocalProgram(p => ({...p, name: e.target.value}))} className="w-full border p-2 rounded"/>
            <select
                value={localProgram.category || ''}
                onChange={e => setLocalProgram(p => ({...p, category: e.target.value as 'on-stage' | 'off-stage'}))}
                className="w-full border p-2 rounded bg-gray-50"
            >
                <option value="">Select Category</option>
                <option value="on-stage">On-Stage</option>
                <option value="off-stage">Off-Stage</option>
            </select>
            <WinnerFields prizeKey="firstPrize" prizeName="1st Prize" />
            <WinnerFields prizeKey="secondPrize" prizeName="2nd Prize" />
            <WinnerFields prizeKey="thirdPrize" prizeName="3rd Prize" />
        </div>
        <div className="mt-6 flex justify-end gap-4">
          <button onClick={onCancel} className="bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300">Cancel</button>
          <button onClick={() => onSave(localProgram as Program)} className="bg-[#224481] text-white py-2 px-4 rounded-md hover:bg-[#246bef]">Save Program</button>
        </div>
      </div>
    </div>
  );
};

const ManagePrograms = () => {
    const { data, setData } = useAppData();
    const [editingProgram, setEditingProgram] = useState<Program | Partial<Program> | null>(null);

    const handleSaveProgram = (programToSave: Program) => {
        const cleanedProgram = { ...programToSave };
        
        if (cleanedProgram.firstPrize && !cleanedProgram.firstPrize.name) { delete cleanedProgram.firstPrize; }
        if (cleanedProgram.secondPrize && !cleanedProgram.secondPrize.name) { delete cleanedProgram.secondPrize; }
        if (cleanedProgram.thirdPrize && !cleanedProgram.thirdPrize.name) { delete cleanedProgram.thirdPrize; }

        if(cleanedProgram.id) { // Existing program
            setData(prev => ({ ...prev, programs: prev.programs.map(p => p.id === cleanedProgram.id ? cleanedProgram : p) }));
        } else { // New program
            const newProgram = { ...cleanedProgram, id: `prog_${new Date().getTime()}`};
            setData(prev => ({ ...prev, programs: [...prev.programs, newProgram] }));
        }
        setEditingProgram(null);
        alert('Program saved!');
    };

    const handleDeleteProgram = (programId: string) => {
        if(window.confirm('Are you sure you want to delete this program?')) {
            setData(prev => ({...prev, programs: prev.programs.filter(p => p.id !== programId)}));
            alert('Program deleted.');
        }
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Manage Programs</h3>
                <button onClick={() => setEditingProgram({ name: '' })} className="flex items-center gap-2 text-sm bg-green-500 text-white py-1 px-3 rounded-md hover:bg-green-600">
                    <Plus size={16} /> Add Program
                </button>
            </div>
            <div className="space-y-2">
              {data.programs.map(program => (
                <div key={program.id} className="flex justify-between items-center p-3 border rounded-md">
                  <div className="flex items-center">
                    <span className="font-medium">{program.name}</span>
                    {program.category && (
                        <span className={`text-xs capitalize ml-3 px-2 py-1 rounded-full ${program.category === 'on-stage' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                            {program.category.replace('-', ' ')}
                        </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingProgram(program)} className="text-sm bg-[#246bef] text-white py-1 px-3 rounded-md hover:bg-[#224481]">
                        Edit
                    </button>
                    <button onClick={() => handleDeleteProgram(program.id)} className="text-sm bg-red-500 text-white p-2 rounded-md hover:bg-red-600">
                        <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {editingProgram && <EditProgramForm program={editingProgram} onSave={handleSaveProgram} onCancel={() => setEditingProgram(null)} />}
        </div>
    );
};

const ManageTeams = () => {
  const { data, setData } = useAppData();
  const [localTeams, setLocalTeams] = useState<Team[]>(JSON.parse(JSON.stringify(data.teams)));

  const handleTeamChange = (teamId: TeamName, field: 'name' | 'score', value: string) => {
    setLocalTeams(prev => prev.map(t => {
      if (t.id === teamId) {
        return { ...t, [field]: field === 'score' ? (parseInt(value, 10) || 0) : value };
      }
      return t;
    }));
  };

  const handleSave = () => {
    setData(prev => ({ ...prev, teams: localTeams }));
    alert('Team details updated!');
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-xl font-semibold mb-4">Manage Teams</h3>
      <div className="space-y-4">
        {localTeams.map(team => (
          <div key={team.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-sm font-medium text-gray-700">Team Name</label>
              <input 
                type="text"
                value={team.name}
                onChange={(e) => handleTeamChange(team.id, 'name', e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#246bef] focus:border-[#246bef] sm:text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Score</label>
              <input 
                type="number"
                value={team.score}
                onChange={(e) => handleTeamChange(team.id, 'score', e.target.value)}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-[#246bef] focus:border-[#246bef] sm:text-sm"
              />
            </div>
          </div>
        ))}
      </div>
      <button onClick={handleSave} className="mt-6 w-full bg-[#224481] text-white py-2 px-4 rounded-md hover:bg-[#246bef] transition-colors">
        Save Team Changes
      </button>
    </div>
  );
};

const ManageSiteContent = () => {
    const { data, setData } = useAppData();
    const [localContent, setLocalContent] = useState<SiteContent>(JSON.parse(JSON.stringify(data.siteContent)));

    const handleChange = (field: keyof SiteContent, value: string) => {
        setLocalContent(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
        setData(prev => ({ ...prev, siteContent: localContent }));
        alert('Site content updated!');
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Manage Site Content</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Main Subtitle (under logo)</label>
                    <input type="text" value={localContent.mainSubtitle} onChange={e => handleChange('mainSubtitle', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Standings Section Title</label>
                    <input type="text" value={localContent.standingsTitle} onChange={e => handleChange('standingsTitle', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Programs Section Title</label>
                    <input type="text" value={localContent.programsTitle} onChange={e => handleChange('programsTitle', e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3" />
                </div>
            </div>
            <button onClick={handleSave} className="mt-6 w-full bg-[#224481] text-white py-2 px-4 rounded-md hover:bg-[#246bef] transition-colors">
                Save Site Content
            </button>
        </div>
    );
};

const EditBlogPostForm = ({ post, onSave, onCancel }: { post: BlogPost | Partial<BlogPost>, onSave: (post: BlogPost) => void, onCancel: () => void }) => {
  const [localPost, setLocalPost] = useState(post);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl">
        <h3 className="text-xl font-semibold mb-4">{post.id ? 'Edit Post' : 'Create New Post'}</h3>
        <input 
          type="text" 
          placeholder="Post Title" 
          value={localPost.title || ''} 
          onChange={e => setLocalPost(p => ({...p, title: e.target.value}))} 
          className="w-full border p-2 rounded mb-4"
        />
        <textarea
          placeholder="Post Content"
          value={localPost.content || ''}
          onChange={e => setLocalPost(p => ({...p, content: e.target.value}))}
          className="w-full border p-2 rounded mb-4 h-64"
        />
        <div className="mt-6 flex justify-end gap-4">
          <button onClick={onCancel} className="bg-gray-200 text-gray-800 py-2 px-4 rounded-md hover:bg-gray-300">Cancel</button>
          <button onClick={() => onSave(localPost as BlogPost)} className="bg-[#224481] text-white py-2 px-4 rounded-md hover:bg-[#246bef]">Save Post</button>
        </div>
      </div>
    </div>
  );
};

const ManageBlogs = () => {
    const { data, setData } = useAppData();
    const [editingPost, setEditingPost] = useState<BlogPost | Partial<BlogPost> | null>(null);

    const handleSavePost = (postToSave: BlogPost) => {
        if(postToSave.id) { // Existing post
            setData(prev => ({ ...prev, blogPosts: prev.blogPosts.map(p => p.id === postToSave.id ? postToSave : p) }));
        } else { // New post
            const newPost = { ...postToSave, id: `post_${new Date().getTime()}`, createdAt: new Date().toISOString() };
            setData(prev => ({ ...prev, blogPosts: [newPost, ...prev.blogPosts] }));
        }
        setEditingPost(null);
        alert('Blog post saved!');
    };
    
    const handleDeletePost = (postId: string) => {
        if(window.confirm('Are you sure you want to delete this post?')) {
            setData(prev => ({...prev, blogPosts: prev.blogPosts.filter(p => p.id !== postId)}));
            alert('Post deleted.');
        }
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Manage Blog Posts</h3>
                <button onClick={() => setEditingPost({ title: '', content: '' })} className="flex items-center gap-2 text-sm bg-green-500 text-white py-1 px-3 rounded-md hover:bg-green-600">
                    <Plus size={16} /> Add Post
                </button>
            </div>
            <div className="space-y-2">
              {data.blogPosts.map(post => (
                <div key={post.id} className="flex justify-between items-center p-3 border rounded-md">
                  <div>
                    <span className="font-medium">{post.title}</span>
                    <p className="text-xs text-gray-500">
                        {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingPost(post)} className="text-sm bg-[#246bef] text-white py-1 px-3 rounded-md hover:bg-[#224481]">
                        Edit
                    </button>
                     <button onClick={() => handleDeletePost(post.id)} className="text-sm bg-red-500 text-white p-2 rounded-md hover:bg-red-600">
                        <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
              {data.blogPosts.length === 0 && (
                <p className="text-center text-gray-500 py-4">No blog posts yet.</p>
              )}
            </div>
            {editingPost && <EditBlogPostForm post={editingPost} onSave={handleSavePost} onCancel={() => setEditingPost(null)} />}
        </div>
    );
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState('programs');
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminAuthenticated');
    navigate('/admin');
  };

  const getTabClassName = (tabName: string) => {
    return `px-4 py-2 text-sm font-medium rounded-md ${activeTab === tabName ? 'bg-[#224481] text-white' : 'text-gray-600 hover:bg-gray-200'}`;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col sm:flex-row justify-between sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600">Manage festival results and content.</p>
          </div>
          <button onClick={handleLogout} className="bg-red-500 text-white py-2 px-4 rounded-md hover:bg-red-600 self-start sm:self-center">Logout</button>
        </header>

        <nav className="flex space-x-2 border-b mb-6 overflow-x-auto pb-2">
            <button className={getTabClassName('programs')} onClick={() => setActiveTab('programs')}>Programs</button>
            <button className={getTabClassName('teams')} onClick={() => setActiveTab('teams')}>Teams</button>
            <button className={getTabClassName('content')} onClick={() => setActiveTab('content')}>Site Content</button>
            <button className={getTabClassName('blogs')} onClick={() => setActiveTab('blogs')}>Blogs</button>
        </nav>

        <main>
            {activeTab === 'programs' && <ManagePrograms />}
            {activeTab === 'teams' && <ManageTeams />}
            {activeTab === 'content' && <ManageSiteContent />}
            {activeTab === 'blogs' && <ManageBlogs />}
        </main>
      </div>
    </div>
  );
}