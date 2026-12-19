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
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          mix-blend-mode: normal;
        }
      `,
      line: 2,
      column: 19,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.mix-blend-mode.normal',
        '"normal" value specified as mix-blend-mode',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/mix-blend-mode',
      ),
    },
  ],
});
