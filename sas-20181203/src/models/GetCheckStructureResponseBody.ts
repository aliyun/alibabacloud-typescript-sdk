// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCheckStructureResponseBodyCheckStructureResponseStandardsRequirementsSections extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item section.
   * 
   * @example
   * 177
   */
  id?: number;
  /**
   * @remarks
   * The name of the check item section.
   * 
   * @example
   * Access Control
   */
  showName?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      showName: 'ShowName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      showName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckStructureResponseBodyCheckStructureResponseStandardsRequirements extends $dara.Model {
  /**
   * @remarks
   * The ID of the check item requirement.
   * 
   * @example
   * 46
   */
  id?: number;
  /**
   * @remarks
   * The check item sections.
   */
  sections?: GetCheckStructureResponseBodyCheckStructureResponseStandardsRequirementsSections[];
  /**
   * @remarks
   * The name of the check item requirement.
   * 
   * @example
   * Networking
   */
  showName?: string;
  /**
   * @remarks
   * The total number of check items under the check item requirement.
   * 
   * @example
   * 36
   */
  totalCheckCount?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      sections: 'Sections',
      showName: 'ShowName',
      totalCheckCount: 'TotalCheckCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      sections: { 'type': 'array', 'itemType': GetCheckStructureResponseBodyCheckStructureResponseStandardsRequirementsSections },
      showName: 'string',
      totalCheckCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.sections)) {
      $dara.Model.validateArray(this.sections);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckStructureResponseBodyCheckStructureResponseStandards extends $dara.Model {
  /**
   * @remarks
   * The ID of the cloud configuration check item standard.
   * 
   * @example
   * 8
   */
  id?: number;
  /**
   * @remarks
   * The standard of the cloud configuration check item.
   */
  requirements?: GetCheckStructureResponseBodyCheckStructureResponseStandardsRequirements[];
  /**
   * @remarks
   * The name of the cloud configuration check item standard.
   * 
   * @example
   * Alibaba Cloud best security practices
   */
  showName?: string;
  /**
   * @remarks
   * The business type corresponding to the cloud configuration check item standard. Valid values:
   * 
   * - RISK: Security risk
   * 
   * - IDENTITY_PERMISSION: Identity and permission management (CIEM)
   * 
   * - COMPLIANCE: Security compliance
   * 
   * - KSPM: Kubernetes configuration management (KSPM)
   * 
   * - AISPM: AI configuration management (AISPM)
   * 
   * @example
   * IDENTITY_PERMISSION
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      requirements: 'Requirements',
      showName: 'ShowName',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      requirements: { 'type': 'array', 'itemType': GetCheckStructureResponseBodyCheckStructureResponseStandardsRequirements },
      showName: 'string',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.requirements)) {
      $dara.Model.validateArray(this.requirements);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckStructureResponseBodyCheckStructureResponse extends $dara.Model {
  /**
   * @remarks
   * The business type of the cloud configuration check item. Valid values:
   * 
   * - RISK: Security risk
   * 
   * - IDENTITY_PERMISSION: Identity and permission management (CIEM)
   * 
   * - COMPLIANCE: Security compliance
   * 
   * - KSPM: Kubernetes configuration management (KSPM)
   * 
   * - AISPM: AI configuration management (AISPM)
   * 
   * @example
   * RISK
   */
  standardType?: string;
  /**
   * @remarks
   * The structure information of the check items under the business type of the cloud configuration check item.
   */
  standards?: GetCheckStructureResponseBodyCheckStructureResponseStandards[];
  static names(): { [key: string]: string } {
    return {
      standardType: 'StandardType',
      standards: 'Standards',
    };
  }

  static types(): { [key: string]: any } {
    return {
      standardType: 'string',
      standards: { 'type': 'array', 'itemType': GetCheckStructureResponseBodyCheckStructureResponseStandards },
    };
  }

  validate() {
    if(Array.isArray(this.standards)) {
      $dara.Model.validateArray(this.standards);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetCheckStructureResponseBody extends $dara.Model {
  /**
   * @remarks
   * The structure information of the cloud configuration check items.
   */
  checkStructureResponse?: GetCheckStructureResponseBodyCheckStructureResponse[];
  /**
   * @remarks
   * The ID of the request, which is a unique identifier generated by Alibaba Cloud for the request. You can use this ID to troubleshoot and locate issues.
   * 
   * @example
   * 379a9b8f-107b-4630-9e95-2299a1ea****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      checkStructureResponse: 'CheckStructureResponse',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkStructureResponse: { 'type': 'array', 'itemType': GetCheckStructureResponseBodyCheckStructureResponse },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkStructureResponse)) {
      $dara.Model.validateArray(this.checkStructureResponse);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

