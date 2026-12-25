// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ProfileSpecModulesParams extends $dara.Model {
  /**
   * @remarks
   * 模块参数名称。同一模块内名称不能重复。
   * 
   * This parameter is required.
   * 
   * @example
   * backend
   */
  key?: string;
  /**
   * @remarks
   * 按参数名传字符串。backend 支持 NonCupti 和 CuptiCoolBPF，默认 NonCupti。cudaGraphEnabled 支持 true 和 false，默认 false，为 true 时须指定 CuptiCoolBPF。samplingFrequency 支持 1–1000 Hz 的整数，可带 Hz 后缀，默认 100。samplingProbability 支持 0–100 的整数，默认 10，仅 NonCupti 后端使用。
   * 
   * This parameter is required.
   * 
   * @example
   * NonCupti
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ProfileSpecModules extends $dara.Model {
  /**
   * @remarks
   * 支持 gpucuda-metric、cpu-stack 和 gpu-kernel。GpuKernel 是 gpu-kernel 的别名。
   * 
   * This parameter is required.
   * 
   * @example
   * gpu-kernel
   */
  name?: string;
  /**
   * @remarks
   * gpu-kernel 支持配置模块参数。
   */
  params?: ProfileSpecModulesParams[];
  static names(): { [key: string]: string } {
    return {
      name: 'Name',
      params: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      name: 'string',
      params: { 'type': 'array', 'itemType': ProfileSpecModulesParams },
    };
  }

  validate() {
    if(Array.isArray(this.params)) {
      $dara.Model.validateArray(this.params);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ProfileSpec extends $dara.Model {
  /**
   * @remarks
   * 采集模块。省略时使用 cpu-stack 和 gpu-kernel。模块名称区分大小写，同一请求中不能重复。未指定 gpu-kernel 时，CMS 补齐默认的 gpu-kernel 配置。
   */
  modules?: ProfileSpecModules[];
  /**
   * @remarks
   * Continuous 的采集窗口，单位为秒，范围为 5–300。省略时使用 30 秒。
   * 
   * @example
   * 30
   */
  windowSeconds?: number;
  static names(): { [key: string]: string } {
    return {
      modules: 'Modules',
      windowSeconds: 'WindowSeconds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      modules: { 'type': 'array', 'itemType': ProfileSpecModules },
      windowSeconds: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.modules)) {
      $dara.Model.validateArray(this.modules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

