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
        features: ['types', 'types.resolution'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { image-resolution: 1x; }
      `,
      line: 1,
      column: 26,
      endLine: 1,
      endColumn: 27,
      message: messages.rejected(
        'types.resolution.x',
        '"x" unit',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Values/resolution',
        '',
      ),
    },
  ],
});
