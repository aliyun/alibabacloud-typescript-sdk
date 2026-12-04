// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTopJobInfoRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  endTime?: number;
  jobInfoType?: string;
  projectList?: string[];
  quotaNicknameList?: string[];
  region?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  startTime?: number;
  tenantId?: string;
  topN?: number;
  type?: string;
  static names(): { [key: string]: string } {
    return {
      endTime: 'endTime',
      jobInfoType: 'jobInfoType',
      projectList: 'projectList',
      quotaNicknameList: 'quotaNicknameList',
      region: 'region',
      startTime: 'startTime',
      tenantId: 'tenantId',
      topN: 'topN',
      type: 'type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      jobInfoType: 'string',
      projectList: { 'type': 'array', 'itemType': 'string' },
      quotaNicknameList: { 'type': 'array', 'itemType': 'string' },
      region: 'string',
      startTime: 'number',
      tenantId: 'string',
      topN: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.projectList)) {
      $dara.Model.validateArray(this.projectList);
    }
    if(Array.isArray(this.quotaNicknameList)) {
      $dara.Model.validateArray(this.quotaNicknameList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

