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
        #id { fill-rule: red; }
      `,
      line: 1,
      column: 7,
      endLine: 1,
      endColumn: 16,
      message: messages.rejected(
        'properties.fill-rule',
        '"fill-rule" property',
        'IE 8. See https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/fill-rule',
        '',
      ),
    },
  ],
});
