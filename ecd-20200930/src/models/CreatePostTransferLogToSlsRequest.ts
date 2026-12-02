// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreatePostTransferLogToSlsRequest extends $dara.Model {
  /**
   * @example
   * ali-test-project
   */
  existedProjectName?: string;
  /**
   * @example
   * ali-test-project
   */
  projectName?: string;
  /**
   * @example
   * cn-hangzhou
   */
  slsRegionId?: string;
  /**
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

