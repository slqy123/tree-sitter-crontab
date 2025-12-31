package tree_sitter_crontab_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_crontab "github.com/slqy123/tree-sitter-crontab/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_crontab.Language())
	if language == nil {
		t.Errorf("Error loading Crontab grammar")
	}
}
