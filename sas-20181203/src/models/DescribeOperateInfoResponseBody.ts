// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOperateInfoResponseBody extends $dara.Model {
  dateArray?: string[];
  healthCheckAaggregatValueArray?: string[];
  healthCheckDealedCount?: number;
  healthCheckValueArray?: string[];
  requestId?: string;
  securityEventDealedCount?: number;
  success?: boolean;
  suspEventAaggregatValueArray?: string[];
  suspEventValueArray?: string[];
  vulAaggregatValueArray?: string[];
  vulValueArray?: string[];
  vulnerabilityDealedCount?: number;
  static names(): { [key: string]: string } {
    return {
      dateArray: 'DateArray',
      healthCheckAaggregatValueArray: 'HealthCheckAaggregatValueArray',
      healthCheckDealedCount: 'HealthCheckDealedCount',
      healthCheckValueArray: 'HealthCheckValueArray',
      requestId: 'RequestId',
      securityEventDealedCount: 'SecurityEventDealedCount',
      success: 'Success',
      suspEventAaggregatValueArray: 'SuspEventAaggregatValueArray',
      suspEventValueArray: 'SuspEventValueArray',
      vulAaggregatValueArray: 'VulAaggregatValueArray',
      vulValueArray: 'VulValueArray',
      vulnerabilityDealedCount: 'VulnerabilityDealedCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dateArray: { 'type': 'array', 'itemType': 'string' },
      healthCheckAaggregatValueArray: { 'type': 'array', 'itemType': 'string' },
      healthCheckDealedCount: 'number',
      healthCheckValueArray: { 'type': 'array', 'itemType': 'string' },
      requestId: 'string',
      securityEventDealedCount: 'number',
      success: 'boolean',
      suspEventAaggregatValueArray: { 'type': 'array', 'itemType': 'string' },
      suspEventValueArray: { 'type': 'array', 'itemType': 'string' },
      vulAaggregatValueArray: { 'type': 'array', 'itemType': 'string' },
      vulValueArray: { 'type': 'array', 'itemType': 'string' },
      vulnerabilityDealedCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.dateArray)) {
      $dara.Model.validateArray(this.dateArray);
    }
    if(Array.isArray(this.healthCheckAaggregatValueArray)) {
      $dara.Model.validateArray(this.healthCheckAaggregatValueArray);
    }
    if(Array.isArray(this.healthCheckValueArray)) {
      $dara.Model.validateArray(this.healthCheckValueArray);
    }
    if(Array.isArray(this.suspEventAaggregatValueArray)) {
      $dara.Model.validateArray(this.suspEventAaggregatValueArray);
    }
    if(Array.isArray(this.suspEventValueArray)) {
      $dara.Model.validateArray(this.suspEventValueArray);
    }
    if(Array.isArray(this.vulAaggregatValueArray)) {
      $dara.Model.validateArray(this.vulAaggregatValueArray);
    }
    if(Array.isArray(this.vulValueArray)) {
      $dara.Model.validateArray(this.vulValueArray);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

