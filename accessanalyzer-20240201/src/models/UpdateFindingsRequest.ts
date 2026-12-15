// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateFindingsRequest extends $dara.Model {
  /**
   * @remarks
   * The analyzer name.
   * 
   * This parameter is required.
   * 
   * @example
   * MyAnalyzer
   */
  analyzerName?: string;
  /**
   * @remarks
   * The list of finding IDs to update.
   */
  findingIds?: string[];
  /**
   * @remarks
   * Updates the status of all findings under the specified resource by resource ARN.
   * 
   * @example
   * acs:oss:oss-cn-hangzhou:1234567890:my-bucket
   */
  resourceArn?: string;
  /**
   * @remarks
   * The target status to update to.
   * 
   * This parameter is required.
   * 
   * @example
   * Archived
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      analyzerName: 'AnalyzerName',
      findingIds: 'FindingIds',
      resourceArn: 'ResourceArn',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzerName: 'string',
      findingIds: { 'type': 'array', 'itemType': 'string' },
      resourceArn: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.findingIds)) {
      $dara.Model.validateArray(this.findingIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

