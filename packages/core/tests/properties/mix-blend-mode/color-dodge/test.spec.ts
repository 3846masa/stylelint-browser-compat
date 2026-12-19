/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.mix-blend-mode'],
      },
      browserslist: 'firefox 30',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          mix-blend-mode: color-dodge;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 30,
      message: messages.rejected(
        'properties.mix-blend-mode.color-dodge',
        '"color-dodge" value specified as mix-blend-mode',
        'Firefox 30',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode',
      ),
    },
  ],
});
