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
        features: ['properties.rule-visibility-items'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          rule-visibility-items: around;
        }
      `,
      line: 2,
      column: 26,
      endLine: 2,
      endColumn: 32,
      message: messages.rejected(
        'properties.rule-visibility-items.around',
        '"around" value specified as rule-visibility-items',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/rule-visibility-items',
      ),
    },
  ],
});
