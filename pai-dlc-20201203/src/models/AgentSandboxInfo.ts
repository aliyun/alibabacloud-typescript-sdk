// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AgentSandboxInfo extends $dara.Model {
  /**
   * @remarks
   * The number of CPU cores. This value is null if not collected.
   * 
   * @example
   * 2
   * 
   * **if can be null:**
   * true
   */
  CPUCount?: number;
  /**
   * @remarks
   * The collection time in UTC RFC3339 format.
   * 
   * @example
   * 2026-10-30T06:00:00.500Z
   */
  collectedAt?: string;
  /**
   * @remarks
   * The total disk capacity in bytes. This value is null if not collected.
   * 
   * @example
   * 21474836480
   * 
   * **if can be null:**
   * true
   */
  diskTotal?: number;
  /**
   * @remarks
   * The memory size in MB. This value is null if not collected.
   * 
   * @example
   * 4096
   * 
   * **if can be null:**
   * true
   */
  memoryMB?: number;
  static names(): { [key: string]: string } {
    return {
      CPUCount: 'CPUCount',
      collectedAt: 'CollectedAt',
      diskTotal: 'DiskTotal',
      memoryMB: 'MemoryMB',
    };
  }

  static types(): { [key: string]: any } {
    return {
      CPUCount: 'number',
      collectedAt: 'string',
      diskTotal: 'number',
      memoryMB: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

