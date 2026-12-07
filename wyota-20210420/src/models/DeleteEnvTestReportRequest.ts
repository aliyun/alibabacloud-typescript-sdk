// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteEnvTestReportRequest extends $dara.Model {
  /**
   * @remarks
   * The main business type.
   * 
   * @example
   * enterprise
   */
  mainBizType?: string;
  /**
   * @remarks
   * The ID of the environment survey report.
   * 
   * @example
   * 123abc
   */
  testId?: string;
  static names(): { [key: string]: string } {
    return {
      mainBizType: 'MainBizType',
      testId: 'TestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mainBizType: 'string',
      testId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

