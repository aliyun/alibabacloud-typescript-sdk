// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListTopJobInfoShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  endTime?: number;
  jobInfoType?: string;
  projectListShrink?: string;
  quotaNicknameListShrink?: string;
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
      projectListShrink: 'projectList',
      quotaNicknameListShrink: 'quotaNicknameList',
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
      projectListShrink: 'string',
      quotaNicknameListShrink: 'string',
      region: 'string',
      startTime: 'number',
      tenantId: 'string',
      topN: 'number',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

