// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobAnalyzeQuotaDistributionResponseBodyDataRunningCurrentJob extends $dara.Model {
  cu?: number;
  instanceId?: string;
  percent?: number;
  priority?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      instanceId: 'instanceId',
      percent: 'percent',
      priority: 'priority',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
      instanceId: 'string',
      percent: 'number',
      priority: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobAnalyzeQuotaDistributionResponseBodyDataRunningDistribution extends $dara.Model {
  cu?: number;
  jobCount?: number;
  percent?: number;
  priority?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      jobCount: 'jobCount',
      percent: 'percent',
      priority: 'priority',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
      jobCount: 'number',
      percent: 'number',
      priority: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobAnalyzeQuotaDistributionResponseBodyDataRunning extends $dara.Model {
  currentJob?: GetJobAnalyzeQuotaDistributionResponseBodyDataRunningCurrentJob;
  distribution?: GetJobAnalyzeQuotaDistributionResponseBodyDataRunningDistribution[];
  totalCu?: number;
  totalJobCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentJob: 'currentJob',
      distribution: 'distribution',
      totalCu: 'totalCu',
      totalJobCount: 'totalJobCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentJob: GetJobAnalyzeQuotaDistributionResponseBodyDataRunningCurrentJob,
      distribution: { 'type': 'array', 'itemType': GetJobAnalyzeQuotaDistributionResponseBodyDataRunningDistribution },
      totalCu: 'number',
      totalJobCount: 'number',
    };
  }

  validate() {
    if(this.currentJob && typeof (this.currentJob as any).validate === 'function') {
      (this.currentJob as any).validate();
    }
    if(Array.isArray(this.distribution)) {
      $dara.Model.validateArray(this.distribution);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobAnalyzeQuotaDistributionResponseBodyDataWaitingCurrentJob extends $dara.Model {
  cu?: number;
  instanceId?: string;
  percent?: number;
  priority?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      instanceId: 'instanceId',
      percent: 'percent',
      priority: 'priority',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
      instanceId: 'string',
      percent: 'number',
      priority: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobAnalyzeQuotaDistributionResponseBodyDataWaitingDistribution extends $dara.Model {
  cu?: number;
  jobCount?: number;
  percent?: number;
  priority?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      jobCount: 'jobCount',
      percent: 'percent',
      priority: 'priority',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
      jobCount: 'number',
      percent: 'number',
      priority: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobAnalyzeQuotaDistributionResponseBodyDataWaiting extends $dara.Model {
  currentJob?: GetJobAnalyzeQuotaDistributionResponseBodyDataWaitingCurrentJob;
  distribution?: GetJobAnalyzeQuotaDistributionResponseBodyDataWaitingDistribution[];
  totalCu?: number;
  totalJobCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentJob: 'currentJob',
      distribution: 'distribution',
      totalCu: 'totalCu',
      totalJobCount: 'totalJobCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentJob: GetJobAnalyzeQuotaDistributionResponseBodyDataWaitingCurrentJob,
      distribution: { 'type': 'array', 'itemType': GetJobAnalyzeQuotaDistributionResponseBodyDataWaitingDistribution },
      totalCu: 'number',
      totalJobCount: 'number',
    };
  }

  validate() {
    if(this.currentJob && typeof (this.currentJob as any).validate === 'function') {
      (this.currentJob as any).validate();
    }
    if(Array.isArray(this.distribution)) {
      $dara.Model.validateArray(this.distribution);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobAnalyzeQuotaDistributionResponseBodyData extends $dara.Model {
  currentTime?: number;
  quotaNickname?: string;
  running?: GetJobAnalyzeQuotaDistributionResponseBodyDataRunning;
  waiting?: GetJobAnalyzeQuotaDistributionResponseBodyDataWaiting;
  static names(): { [key: string]: string } {
    return {
      currentTime: 'currentTime',
      quotaNickname: 'quotaNickname',
      running: 'running',
      waiting: 'waiting',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentTime: 'number',
      quotaNickname: 'string',
      running: GetJobAnalyzeQuotaDistributionResponseBodyDataRunning,
      waiting: GetJobAnalyzeQuotaDistributionResponseBodyDataWaiting,
    };
  }

  validate() {
    if(this.running && typeof (this.running as any).validate === 'function') {
      (this.running as any).validate();
    }
    if(this.waiting && typeof (this.waiting as any).validate === 'function') {
      (this.waiting as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetJobAnalyzeQuotaDistributionResponseBody extends $dara.Model {
  data?: GetJobAnalyzeQuotaDistributionResponseBodyData;
  errorCode?: string;
  errorMsg?: string;
  httpCode?: number;
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetJobAnalyzeQuotaDistributionResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

