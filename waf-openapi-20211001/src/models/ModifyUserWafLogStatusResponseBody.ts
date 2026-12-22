// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyUserWafLogStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The name of the Logstore in Simple Log Service.
   * 
   * @example
   * wafng-logstore
   */
  logStoreName?: string;
  /**
   * @remarks
   * The name of the Simple Log Service project.
   * 
   * @example
   * wafng-project-xxxxxxx-cn-hangzhou
   */
  project?: string;
  /**
   * @remarks
   * **[Deprecated]** This field is deprecated.
   * 
   * @example
   * false
   * 
   * @deprecated
   */
  projectName?: boolean;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D7861F61-5B61-****-A47C-6B19160*****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      logStoreName: 'LogStoreName',
      project: 'Project',
      projectName: 'ProjectName',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      logStoreName: 'string',
      project: 'string',
      projectName: 'boolean',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

