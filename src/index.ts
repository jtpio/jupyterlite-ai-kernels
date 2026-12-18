// Copyright (c) JupyterLite Contributors
// Distributed under the terms of the Modified BSD License.

import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';

import { IRenderMimeRegistry } from '@jupyterlab/rendermime';

import { IKernelSpecs } from '@jupyterlite/services';

import { IAgentSettings, IToolRegistry } from '@jupyter-ai/agent-lite';

import {
  IAISettingsModel,
  IAgentManagerFactory,
  IProviderRegistry
} from '@jupyter-ai/jupyternaut-lite';

// Kernel specs must be registered at activation for the launcher to list them.
// eslint-disable-next-line jupyter/prefer-lazy-imports
import { AIKernelManager } from './kernel-manager';

/**
 * A plugin to register AI kernels dynamically based on configured providers.
 */
const aiKernelsPlugin: JupyterFrontEndPlugin<void> = {
  id: 'jupyterlite-ai-kernels:plugin',
  description: 'Registers one AI kernel per configured AI provider.',
  autoStart: true,
  requires: [IKernelSpecs, IAISettingsModel, IAgentManagerFactory],
  optional: [
    IProviderRegistry,
    IToolRegistry,
    IRenderMimeRegistry,
    IAgentSettings
  ],
  activate: (
    app: JupyterFrontEnd,
    kernelSpecs: IKernelSpecs,
    settingsModel: IAISettingsModel,
    agentManagerFactory: IAgentManagerFactory,
    providerRegistry: IProviderRegistry | null,
    toolRegistry: IToolRegistry | null,
    renderMimeRegistry: IRenderMimeRegistry | null,
    agentSettings: IAgentSettings | null
  ) => {
    new AIKernelManager({
      kernelSpecs,
      settingsModel,
      agentManagerFactory,
      providerRegistry: providerRegistry ?? undefined,
      toolRegistry: toolRegistry ?? undefined,
      renderMimeRegistry: renderMimeRegistry ?? undefined,
      agentSettings: agentSettings ?? undefined
    });
  }
};

export default [aiKernelsPlugin];
