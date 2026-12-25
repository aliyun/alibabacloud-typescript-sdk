// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AgentSandboxInfo } from "./AgentSandboxInfo";


export class AgentPlatformJob extends $dara.Model {
  /**
   * @example
   * agent-job-example
   */
  agentJobId?: string;
  /**
   * @example
   * 0
   */
  attempt?: number;
  /**
   * @example
   * 2026-10-30T06:00:00Z
   */
  createdAt?: string;
  /**
   * @example
   * 1250
   * 
   * **if can be null:**
   * true
   */
  durationMs?: number;
  /**
   * @example
   * 2026-10-30T06:00:01.250Z
   * 
   * **if can be null:**
   * true
   */
  finishedAt?: string;
  /**
   * @example
   * sample-001
   */
  instanceId?: string;
  /**
   * @example
   * dlc5yfk7eyg95lac
   */
  jobId?: string;
  /**
   * @example
   * sandbox-example
   * 
   * **if can be null:**
   * true
   */
  sandboxId?: string;
  /**
   * **if can be null:**
   * true
   */
  sandboxInfo?: AgentSandboxInfo;
  /**
   * @example
   * Succeeded
   */
  status?: string;
  /**
   * @example
   * ["scenario:swe"]
   */
  tags?: string[];
  /**
   * @example
   * swe-bench
   */
  template?: string;
  static names(): { [key: string]: string } {
    return {
      agentJobId: 'AgentJobId',
      attempt: 'Attempt',
      createdAt: 'CreatedAt',
      durationMs: 'DurationMs',
      finishedAt: 'FinishedAt',
      instanceId: 'InstanceId',
      jobId: 'JobId',
      sandboxId: 'SandboxId',
      sandboxInfo: 'SandboxInfo',
      status: 'Status',
      tags: 'Tags',
      template: 'Template',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentJobId: 'string',
      attempt: 'number',
      createdAt: 'string',
      durationMs: 'number',
      finishedAt: 'string',
      instanceId: 'string',
      jobId: 'string',
      sandboxId: 'string',
      sandboxInfo: AgentSandboxInfo,
      status: 'string',
      tags: { 'type': 'array', 'itemType': 'string' },
      template: 'string',
    };
  }

  validate() {
    if(this.sandboxInfo && typeof (this.sandboxInfo as any).validate === 'function') {
      (this.sandboxInfo as any).validate();
    }
    if(Array.isArray(this.tags)) {
      $dara.Model.validateArray(this.tags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

