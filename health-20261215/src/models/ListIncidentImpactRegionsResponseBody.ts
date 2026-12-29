// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentImpactRegionsResponseBodyDataRegionName extends $dara.Model {
  en?: string;
  zh?: string;
  static names(): { [key: string]: string } {
    return {
      en: 'En',
      zh: 'Zh',
    };
  }

  static types(): { [key: string]: any } {
    return {
      en: 'string',
      zh: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentImpactRegionsResponseBodyData extends $dara.Model {
  regionCode?: string;
  regionName?: ListIncidentImpactRegionsResponseBodyDataRegionName;
  static names(): { [key: string]: string } {
    return {
      regionCode: 'RegionCode',
      regionName: 'RegionName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      regionCode: 'string',
      regionName: ListIncidentImpactRegionsResponseBodyDataRegionName,
    };
  }

  validate() {
    if(this.regionName && typeof (this.regionName as any).validate === 'function') {
      (this.regionName as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListIncidentImpactRegionsResponseBody extends $dara.Model {
  code?: number;
  /**
   * @remarks
   * 影响地域列表
   */
  data?: ListIncidentImpactRegionsResponseBodyData[];
  message?: string;
  requestId?: string;
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: { 'type': 'array', 'itemType': ListIncidentImpactRegionsResponseBodyData },
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

