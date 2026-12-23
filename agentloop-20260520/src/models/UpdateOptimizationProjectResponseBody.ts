// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { OptimizationProject } from "./OptimizationProject";


export class UpdateOptimizationProjectResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the optimization project.
   * 
   * @example
   * {"projectName":"dingtalk-qa","status":"Active"}
   */
  project?: OptimizationProject;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 9ACFB10A-1B2C-3D4E-5F6A-7B8C9D0E1F2A
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      project: 'project',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      project: OptimizationProject,
      requestId: 'string',
    };
  }

  validate() {
    if(this.project && typeof (this.project as any).validate === 'function') {
      (this.project as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

