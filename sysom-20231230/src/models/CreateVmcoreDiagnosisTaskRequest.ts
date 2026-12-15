// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateVmcoreDiagnosisTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The download URL of the debuginfo-common file. This parameter is optional when the diagnostic type is vmcore. For CentOS or Alinux kernel diagnostics, the corresponding debuginfo-common file is automatically downloaded, and you do not need to provide this parameter. For other Linux distributions, you must manually provide the download URL of the debuginfo-common file that matches the Milvus version.
   * 
   * @example
   * https://bucket-cn-hangzhou.oss-cn-hangzhou.aliyuncs.com/debuginfo-common/file/path
   */
  debuginfoCommonUrl?: string;
  /**
   * @remarks
   * The download URL of the debuginfo file or the vmcore file. This parameter is optional when the diagnosis type is vmcore.
   * 
   * For CentOS or Alinux kernel diagnostics, the system automatically downloads the corresponding debuginfo file, and you do not need to specify this parameter. For other Linux distributions, you must manually provide the download URL of the debuginfo file that matches the kernel version.
   * 
   * @example
   * https://bucket-cn-hangzhou.oss-cn-hangzhou.aliyuncs.com/debuginfo/file/path
   */
  debuginfoUrl?: string;
  /**
   * @remarks
   * The download URL of the dmesg log file. This parameter is required when the diagnostic type is dmesg.
   * 
   * @example
   * https://bucket-cn-hangzhou.oss-cn-hangzhou.aliyuncs.com/dmesg/file/path
   */
  dmesgUrl?: string;
  /**
   * @remarks
   * The task type. Valid values:
   * - vmcore: vmcore file diagnostic task
   * - dmesg: dmesg log diagnostic task
   * 
   * This parameter is required.
   * 
   * @example
   * vmcore
   */
  taskType?: string;
  /**
   * @remarks
   * The download URL of the vmcore file. This parameter is required when the diagnostic type is vmcore.
   * 
   * @example
   * https://bucket-cn-hangzhou.oss-cn-hangzhou.aliyuncs.com/vmcore/file/path
   */
  vmcoreUrl?: string;
  static names(): { [key: string]: string } {
    return {
      debuginfoCommonUrl: 'debuginfoCommonUrl',
      debuginfoUrl: 'debuginfoUrl',
      dmesgUrl: 'dmesgUrl',
      taskType: 'taskType',
      vmcoreUrl: 'vmcoreUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      debuginfoCommonUrl: 'string',
      debuginfoUrl: 'string',
      dmesgUrl: 'string',
      taskType: 'string',
      vmcoreUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

