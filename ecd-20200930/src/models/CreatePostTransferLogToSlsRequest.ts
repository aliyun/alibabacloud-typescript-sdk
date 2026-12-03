// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreatePostTransferLogToSlsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the existing Simple Log Service project referenced in the configuration.
   * 
   * @example
   * ali-test-project
   */
  existedProjectName?: string;
  /**
   * @remarks
   * The name of the Simple Log Service project specified in the file transfer log delivery configuration.
   * 
   * @example
   * ali-test-project
   */
  projectName?: string;
  /**
   * @remarks
   * The region ID of the Simple Log Service project that receives file transfer logs.
   * 
   * @example
   * cn-hangzhou
   */
  slsRegionId?: string;
  /**
   * @remarks
   * The retention period of file transfer logs in Simple Log Service, in days.
   * 
   * @example
   * 30
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      existedProjectName: 'ExistedProjectName',
      projectName: 'ProjectName',
      slsRegionId: 'SlsRegionId',
      ttl: 'Ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      existedProjectName: 'string',
      projectName: 'string',
      slsRegionId: 'string',
      ttl: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

