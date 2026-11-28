'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Icon } from './icon';
import { publicFile } from '@/lib/portfolio';

export function DeviceStudy() {
  const [mode, setMode] = useState<'desktop' | 'phone'>('desktop');
  const phone = mode === 'phone';
  return (
    <figure className="device-study">
      <div className="demo-heading">
        <h2>نفس الصفحة، شاشتان.</h2>
        <div role="group" aria-label="جهاز المعاينة" className="filters interactive-only">
          <button type="button" aria-pressed={!phone} onClick={() => setMode('desktop')}>
            <Icon name="laptop" width="17" /> الحاسوب
          </button>
          <button type="button" aria-pressed={phone} onClick={() => setMode('phone')}>
            <Icon name="phone" width="16" /> الهاتف
          </button>
        </div>
      </div>
      <div className="demo-stage">
        <div className={phone ? 'demo-phone' : 'demo-desktop'}>
          <Image
            src={publicFile(`media/serverplus-${mode}.webp`)}
            width={phone ? 585 : 1140}
            height={phone ? 1088 : 720}
            alt={
              phone
                ? 'خطة استضافة بعرض شاشة الهاتف في ServerPlus'
                : 'خطط الاستضافة معروضة في عمودين على شاشة الحاسوب'
            }
          />
        </div>
      </div>
      <figcaption aria-live="polite">
        {phone
          ? 'لقطة هاتف: تظهر كل خطة في عمود مستقل أثناء التمرير.'
          : 'لقطة حاسوب: تتجاور الخطط لتسهيل مقارنة مواصفاتها.'}
      </figcaption>
    </figure>
  );
}
