
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppData, TeamName, Program, Team, SiteContent } from '../types';

const initialData: AppData = {
  teams: [
    { id: TeamName.Fuerza, name: 'Team Fuerza', score: 1250 },
    { id: TeamName.Valor, name: 'Team Valor', score: 1100 },
    { id: TeamName.Imperio, name: 'Team Imperio', score: 950 },
  ],
  programs: [
    {
      id: 'prog1',
      name: 'Solo Song',
      category: 'on-stage',
      firstPrize: { name: 'Alice', team: TeamName.Fuerza, grade: 'A', point: 100 },
      secondPrize: { name: 'Bob', team: TeamName.Valor, grade: 'A', point: 80 },
      thirdPrize: { name: 'Charlie', team: TeamName.Imperio, grade: 'B', point: 60 },
    },
    {
      id: 'prog2',
      name: 'Group Dance',
      category: 'on-stage',
    },
    {
      id: 'prog3',
      name: 'Mime',
      category: 'on-stage',
    },
     {
      id: 'prog4',
      name: 'Mono Act',
      category: 'on-stage',
    },
    {
      id: 'prog5',
      name: 'Pencil Drawing',
      category: 'off-stage',
    },
    {
      id: 'prog6',
      name: 'Essay Writing',
      category: 'off-stage',
    },
  ],
  siteContent: {
    mainSubtitle: 'Fest Results Live',
    standingsTitle: 'Overall Standings',
    programsTitle: 'Individual Programs',
  },
  blogPosts: [],
  // FIX: Initialize contactSubmissions to an empty array to match the AppData type.
  contactSubmissions: [],
};

const DataContext = createContext<{
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
} | undefined>(undefined);

// FIX: Explicitly type as React.FC to ensure proper handling of children props, which resolves type errors in consuming components.
export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useState<AppData>(() => {
    try {
      const storedData = localStorage.getItem('festAppData');
      return storedData ? JSON.parse(storedData) : initialData;
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return initialData;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('festAppData', JSON.stringify(data));
    } catch (error) {
      console.error('Error writing to localStorage', error);
    }
  }, [data]);

  // FIX: Replaced JSX with React.createElement because this is a .ts file, which doesn't support JSX syntax. This resolves multiple parsing errors.
  return React.createElement(DataContext.Provider, { value: { data, setData } }, children);
};

export const useAppData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useAppData must be used within a DataProvider');
  }
  return context;
};