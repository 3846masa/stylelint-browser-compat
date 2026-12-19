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
        features: ['properties'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id { clip-rule: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 16,
      message: messages.rejected(
        'properties.clip-rule',
        '"clip-rule" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/clip-rule',
        '',
      ),
    },
  ],
});
