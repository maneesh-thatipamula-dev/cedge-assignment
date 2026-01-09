// Quick script to fix type imports for verbatimModuleSyntax
const fs = require('fs');
const path = require('path');

const fixes = [
  {
    file: 'src/components/Users/UserCard.tsx',
    find: "import { User } from '@/types/user';",
    replace: "import type { User } from '@/types/user';"
  },
  {
    file: 'src/components/Users/UserForm.tsx',
    find: "import { useState, FormEvent } from 'react';\nimport { User, UserFormData, UserStatus } from '@/types/user';",
    replace: "import { useState } from 'react';\nimport type { FormEvent } from 'react';\nimport type { User, UserFormData, UserStatus } from '@/types/user';"
  },
  {
    file: 'src/components/Users/UserList.tsx',
    find: "import { User, UserFormData } from '@/types/user';",
    replace: "import type { User, UserFormData } from '@/types/user';"
  },
  {
    file: 'src/components/Users/UserModal.tsx',
    find: "import { ReactNode, useEffect } from 'react';",
    replace: "import { useEffect } from 'react';\nimport type { ReactNode } from 'react';"
  },
  {
    file: 'src/components/Forms/ControlledFormExample.tsx',
    find: "import { useState, FormEvent } from 'react';",
    replace: "import { useState } from 'react';\nimport type { FormEvent } from 'react';"
  },
  {
    file: 'src/components/Forms/UncontrolledFormExample.tsx',
    find: "import { useRef, FormEvent, useState } from 'react';",
    replace: "import { useRef, useState } from 'react';\nimport type { FormEvent } from 'react';"
  },
  {
    file: 'src/components/Kanban/KanbanBoard.tsx',
    find: `import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';`,
    replace: `import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';`
  },
  {
    file: 'src/components/Kanban/KanbanBoard.tsx',
    find: "import { UserStatus } from '@/types/user';",
    replace: "import type { UserStatus } from '@/types/user';"
  },
  {
    file: 'src/components/Kanban/KanbanColumn.tsx',
    find: "import { User, UserStatus } from '@/types/user';",
    replace: "import type { User, UserStatus } from '@/types/user';"
  },
  {
    file: 'src/components/Kanban/UserKanbanCard.tsx',
    find: "import { User } from '@/types/user';",
    replace: "import type { User } from '@/types/user';"
  },
  {
    file: 'src/components/Layout/Container.tsx',
    find: "import { ReactNode } from 'react';",
    replace: "import type { ReactNode } from 'react';"
  },
  {
    file: 'src/services/userService.ts',
    find: "import { User, UserFormData, UserStatus } from '@/types/user';",
    replace: "import type { User, UserFormData, UserStatus } from '@/types/user';"
  },
  {
    file: 'src/store/hooks.ts',
    find: "import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';",
    replace: "import { useDispatch, useSelector } from 'react-redux';\nimport type { TypedUseSelectorHook } from 'react-redux';"
  },
  {
    file: 'src/store/slices/usersSlice.ts',
    find: "import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';",
    replace: "import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';\nimport type { PayloadAction } from '@reduxjs/toolkit';"
  },
  {
    file: 'src/store/slices/usersSlice.ts',
    find: "import { User, UserFormData, UsersState, UserStatus } from '@/types/user';",
    replace: "import type { User, UserFormData, UsersState, UserStatus } from '@/types/user';"
  },
  {
    file: 'src/store/slices/uiSlice.ts',
    find: "import { createSlice, PayloadAction } from '@reduxjs/toolkit';",
    replace: "import { createSlice } from '@reduxjs/toolkit';\nimport type { PayloadAction } from '@reduxjs/toolkit';"
  },
  {
    file: 'src/store/slices/uiSlice.ts',
    find: "import { UserFilters } from '@/types/user';",
    replace: "import type { UserFilters } from '@/types/user';"
  },
  {
    file: 'src/hooks/useLocalStorage.ts',
    find: "import { useState, useEffect, useCallback, Dispatch, SetStateAction } from 'react';",
    replace: "import { useState, useEffect, useCallback } from 'react';\nimport type { Dispatch, SetStateAction } from 'react';"
  },
  {
    file: 'src/miniRedux/exampleReducer.ts',
    find: "import { Action, Reducer } from './createStore';",
    replace: "import type { Action, Reducer } from './createStore';"
  },
];

fixes.forEach(({ file, find, replace }) => {
  const filePath = path.join(__dirname, file);
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes(find)) {
      content = content.replace(find, replace);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Fixed: ${file}`);
    } else {
      console.log(`Skipped (not found): ${file}`);
    }
  } catch (err) {
    console.error(`Error fixing ${file}:`, err.message);
  }
});

console.log('Done!');
